const User = require('../models/User');
const { AppError } = require('../middleware/errorHandler');

// ─── Get Profile ───────────────────────────────────────────────────────────
exports.getProfile = async (req, res, next) => {
  const user = await User.findById(req.user._id).select(
    '-password -refreshToken -passwordResetToken -passwordResetExpire -emailVerificationToken -emailVerificationExpire'
  );

  if (!user) {
    return next(new AppError('User not found.', 404));
  }

  res.status(200).json({ success: true, data: user });
};

// ─── Update Profile ────────────────────────────────────────────────────────
exports.updateProfile = async (req, res, next) => {
  const allowedUpdates = ['name', 'phone'];
  const updates = {};

  allowedUpdates.forEach((field) => {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  });

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  }).select('-password -refreshToken');

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully.',
    data: user,
  });
};

// ─── Get Addresses ─────────────────────────────────────────────────────────
exports.getAddresses = async (req, res, next) => {
  const user = await User.findById(req.user._id).select('addresses');

  res.status(200).json({
    success: true,
    count: user.addresses.length,
    data: user.addresses,
  });
};

// ─── Add Address ───────────────────────────────────────────────────────────
exports.addAddress = async (req, res, next) => {
  const user = await User.findById(req.user._id);

  if (user.addresses.length >= 10) {
    return next(new AppError('Maximum of 10 addresses allowed.', 400));
  }

  const newAddress = req.body;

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
    message: 'Address updated.',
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

  if (wasDefault && user.addresses.length > 0) {
    user.addresses[0].isDefault = true;
  }

  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    message: 'Address deleted.',
    data: user.addresses,
  });
};
