const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { AppError } = require('../middleware/errorHandler');
const sendTokenResponse = require('../utils/sendTokenResponse');
const { sendEmail } = require('../utils/sendEmail');
const cloudinary = require('../config/cloudinary');

// ─── Register ──────────────────────────────────────────────────────────────
exports.register = async (req, res, next) => {
  const { name, email, password, phone } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new AppError('An account with this email already exists.', 400));
  }

  const user = await User.create({ name, email, password, phone });

  // Send welcome email (non-blocking)
  try {
    await sendEmail({
      to: user.email,
      template: 'welcome',
      templateData: [user.name],
    });
  } catch (emailError) {
    console.error('Welcome email failed:', emailError.message);
  }

  await sendTokenResponse(user, 201, res, 'Registration successful! Welcome aboard.');
};

// ─── Login ─────────────────────────────────────────────────────────────────
exports.login = async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    return next(new AppError('Invalid email or password.', 401));
  }

  if (!user.isActive) {
    return next(new AppError('Your account has been deactivated. Please contact support.', 403));
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return next(new AppError('Invalid email or password.', 401));
  }

  await sendTokenResponse(user, 200, res, 'Login successful.');
};

// ─── Logout ────────────────────────────────────────────────────────────────
exports.logout = async (req, res, next) => {
  // Clear refresh token from DB
  await User.findByIdAndUpdate(req.user._id, { refreshToken: null }, { validateBeforeSave: false });

  const cookieOptions = {
    expires: new Date(Date.now()),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  };

  res
    .status(200)
    .cookie('accessToken', '', cookieOptions)
    .cookie('refreshToken', '', cookieOptions)
    .json({ success: true, message: 'Logged out successfully.' });
};

// ─── Refresh Token ─────────────────────────────────────────────────────────
exports.refreshToken = async (req, res, next) => {
  const token = req.cookies?.refreshToken || req.body?.refreshToken;

  if (!token) {
    return next(new AppError('No refresh token provided.', 401));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);

    const user = await User.findById(decoded.id).select('+refreshToken');
    if (!user) {
      return next(new AppError('User not found.', 401));
    }

    if (user.refreshToken !== token) {
      return next(new AppError('Refresh token is invalid or has been revoked.', 401));
    }

    if (!user.isActive) {
      return next(new AppError('Account is deactivated.', 403));
    }

    await sendTokenResponse(user, 200, res, 'Token refreshed successfully.');
  } catch (err) {
    return next(new AppError('Invalid or expired refresh token. Please log in again.', 401));
  }
};

// ─── Get Me ────────────────────────────────────────────────────────────────
exports.getMe = async (req, res, next) => {
  const user = await User.findById(req.user._id).populate('addresses');
  res.status(200).json({ success: true, data: user });
};

// ─── Update Profile ────────────────────────────────────────────────────────
exports.updateProfile = async (req, res, next) => {
  const allowedFields = ['name', 'phone'];
  const updates = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  // Handle email update with uniqueness check
  if (req.body.email && req.body.email !== req.user.email) {
    const emailExists = await User.findOne({ email: req.body.email });
    if (emailExists) {
      return next(new AppError('This email is already in use.', 400));
    }
    updates.email = req.body.email;
    updates.isEmailVerified = false;
  }

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({ success: true, message: 'Profile updated successfully.', data: user });
};

// ─── Update Password ───────────────────────────────────────────────────────
exports.updatePassword = async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user._id).select('+password');

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    return next(new AppError('Current password is incorrect.', 400));
  }

  if (currentPassword === newPassword) {
    return next(new AppError('New password cannot be the same as current password.', 400));
  }

  user.password = newPassword;
  await user.save();

  await sendTokenResponse(user, 200, res, 'Password updated successfully.');
};

// ─── Forgot Password ───────────────────────────────────────────────────────
exports.forgotPassword = async (req, res, next) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) {
    // Don't reveal whether email exists
    return res.status(200).json({
      success: true,
      message: 'If an account with that email exists, a password reset link has been sent.',
    });
  }

  const resetToken = user.getPasswordResetToken();
  await user.save({ validateBeforeSave: false });

  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

  try {
    await sendEmail({
      to: user.email,
      template: 'passwordReset',
      templateData: [user.name, resetUrl],
    });

    res.status(200).json({
      success: true,
      message: 'Password reset link sent to your email.',
    });
  } catch (error) {
    user.passwordResetToken = undefined;
    user.passwordResetExpire = undefined;
    await user.save({ validateBeforeSave: false });
    return next(new AppError('Failed to send password reset email. Please try again later.', 500));
  }
};

// ─── Reset Password ────────────────────────────────────────────────────────
exports.resetPassword = async (req, res, next) => {
  const hashedToken = crypto
    .createHash('sha256')
    .update(req.params.token)
    .digest('hex');

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpire: { $gt: Date.now() },
  }).select('+passwordResetToken +passwordResetExpire');

  if (!user) {
    return next(new AppError('Invalid or expired password reset token.', 400));
  }

  user.password = req.body.password;
  user.passwordResetToken = undefined;
  user.passwordResetExpire = undefined;
  await user.save();

  await sendTokenResponse(user, 200, res, 'Password reset successful.');
};

// ─── Update Avatar ─────────────────────────────────────────────────────────
exports.updateAvatar = async (req, res, next) => {
  if (!req.file) {
    return next(new AppError('Please upload an image.', 400));
  }

  const user = await User.findById(req.user._id);

  // Delete old avatar from cloudinary
  if (user.avatar && user.avatar.publicId) {
    try {
      await cloudinary.uploader.destroy(user.avatar.publicId);
    } catch (err) {
      console.error('Failed to delete old avatar from Cloudinary:', err.message);
    }
  }

  user.avatar = {
    url: req.file.path,
    publicId: req.file.filename,
  };
  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: 'Avatar updated successfully.',
    data: { avatar: user.avatar },
  });
};

// ─── Add Address ───────────────────────────────────────────────────────────
exports.addAddress = async (req, res, next) => {
  const user = await User.findById(req.user._id);

  if (user.addresses.length >= 10) {
    return next(new AppError('Maximum of 10 addresses allowed.', 400));
  }

  const newAddress = req.body;

  // If this is the first address or isDefault is true, set all others to false
  if (newAddress.isDefault || user.addresses.length === 0) {
    user.addresses.forEach((addr) => (addr.isDefault = false));
    newAddress.isDefault = true;
  }

  user.addresses.push(newAddress);
  await user.save({ validateBeforeSave: false });

  res.status(201).json({
    success: true,
    message: 'Address added successfully.',
    data: user.addresses,
  });
};

// ─── Update Address ────────────────────────────────────────────────────────
exports.updateAddress = async (req, res, next) => {
  const user = await User.findById(req.user._id);
  const address = user.addresses.id(req.params.addressId);

  if (!address) {
    return next(new AppError('Address not found.', 404));
  }

  Object.assign(address, req.body);

  if (req.body.isDefault) {
    user.addresses.forEach((addr) => {
      if (addr._id.toString() !== req.params.addressId) {
        addr.isDefault = false;
      }
    });
  }

  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: 'Address updated successfully.',
    data: user.addresses,
  });
};

// ─── Delete Address ────────────────────────────────────────────────────────
exports.deleteAddress = async (req, res, next) => {
  const user = await User.findById(req.user._id);
  const address = user.addresses.id(req.params.addressId);

  if (!address) {
    return next(new AppError('Address not found.', 404));
  }

  const wasDefault = address.isDefault;
  address.deleteOne();

  // If we deleted the default, set the first remaining address as default
  if (wasDefault && user.addresses.length > 0) {
    user.addresses[0].isDefault = true;
  }

  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: 'Address deleted successfully.',
    data: user.addresses,
  });
};

// ─── Set Default Address ───────────────────────────────────────────────────
exports.setDefaultAddress = async (req, res, next) => {
  const user = await User.findById(req.user._id);
  const address = user.addresses.id(req.params.addressId);

  if (!address) {
    return next(new AppError('Address not found.', 404));
  }

  user.addresses.forEach((addr) => (addr.isDefault = false));
  address.isDefault = true;

  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: 'Default address updated.',
    data: user.addresses,
  });
};
