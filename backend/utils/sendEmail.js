const nodemailer = require('nodemailer');

// ─── Create Transporter ────────────────────────────────────────────────────
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: parseInt(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });
};

// ─── Email Templates ───────────────────────────────────────────────────────
const emailTemplates = {
  welcome: (name) => ({
    subject: `Welcome to ${process.env.FROM_NAME}! 🎉`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; text-align: center; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
          .btn { display: inline-block; background: #667eea; color: white; padding: 12px 30px; border-radius: 5px; text-decoration: none; margin-top: 20px; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to ${process.env.FROM_NAME}!</h1>
          </div>
          <div class="content">
            <h2>Hi ${name}! 👋</h2>
            <p>We're thrilled to have you join our community. Your account has been successfully created.</p>
            <p>Start exploring our amazing collection of products and enjoy an exceptional shopping experience.</p>
            <a href="${process.env.CLIENT_URL}/shop" class="btn">Start Shopping</a>
            <p>If you have any questions, feel free to reach out to our support team.</p>
            <p>Happy Shopping! 🛍️</p>
          </div>
          <div class="footer">
            <p>&copy; ${new Date().getFullYear()} ${process.env.FROM_NAME}. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  }),

  orderConfirmation: (name, order) => ({
    subject: `Order Confirmed #${order.orderNumber} - ${process.env.FROM_NAME}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; text-align: center; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
          .order-info { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .item-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
          .total-row { font-weight: bold; font-size: 18px; padding: 15px 0; border-top: 2px solid #333; }
          .btn { display: inline-block; background: #667eea; color: white; padding: 12px 30px; border-radius: 5px; text-decoration: none; margin-top: 20px; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
          table { width: 100%; border-collapse: collapse; }
          td, th { padding: 10px; border-bottom: 1px solid #eee; }
          th { background: #f5f5f5; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✅ Order Confirmed!</h1>
            <p>Order #${order.orderNumber}</p>
          </div>
          <div class="content">
            <h2>Hi ${name}!</h2>
            <p>Thank you for your order. We're processing it and will keep you updated.</p>
            
            <div class="order-info">
              <h3>Order Summary</h3>
              <table>
                <tr><th>Item</th><th>Qty</th><th>Price</th></tr>
                ${order.items.map(item => `
                  <tr>
                    <td>${item.name}</td>
                    <td>${item.quantity}</td>
                    <td>$${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                `).join('')}
              </table>
              <br/>
              <p><strong>Subtotal:</strong> $${order.itemsPrice.toFixed(2)}</p>
              <p><strong>Shipping:</strong> $${order.shippingPrice.toFixed(2)}</p>
              <p><strong>Tax:</strong> $${order.taxPrice.toFixed(2)}</p>
              <p><strong>Total:</strong> $${order.totalPrice.toFixed(2)}</p>
            </div>

            <div class="order-info">
              <h3>Shipping Address</h3>
              <p>
                ${order.shippingAddress.fullName}<br/>
                ${order.shippingAddress.street}<br/>
                ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zip}<br/>
                ${order.shippingAddress.country}
              </p>
            </div>

            <a href="${process.env.CLIENT_URL}/orders/${order._id}" class="btn">View Order Details</a>
          </div>
          <div class="footer">
            <p>&copy; ${new Date().getFullYear()} ${process.env.FROM_NAME}. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  }),

  passwordReset: (name, resetUrl) => ({
    subject: `Password Reset Request - ${process.env.FROM_NAME}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; text-align: center; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
          .btn { display: inline-block; background: #f5576c; color: white; padding: 12px 30px; border-radius: 5px; text-decoration: none; margin-top: 20px; }
          .warning { background: #fff3cd; border: 1px solid #ffc107; padding: 15px; border-radius: 5px; margin-top: 20px; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔐 Password Reset</h1>
          </div>
          <div class="content">
            <h2>Hi ${name}!</h2>
            <p>We received a request to reset your password. Click the button below to create a new password:</p>
            <a href="${resetUrl}" class="btn">Reset My Password</a>
            <div class="warning">
              <strong>⚠️ Important:</strong>
              <ul>
                <li>This link is valid for only <strong>10 minutes</strong></li>
                <li>If you didn't request this, please ignore this email</li>
                <li>Your password will remain unchanged</li>
              </ul>
            </div>
            <p>If the button doesn't work, copy and paste this link into your browser:</p>
            <p style="word-break: break-all; font-size: 12px; color: #666;">${resetUrl}</p>
          </div>
          <div class="footer">
            <p>&copy; ${new Date().getFullYear()} ${process.env.FROM_NAME}. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  }),

  orderStatusUpdate: (name, order, newStatus) => ({
    subject: `Order #${order.orderNumber} - Status Update: ${newStatus.toUpperCase()}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; text-align: center; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
          .status-badge { display: inline-block; background: #4facfe; color: white; padding: 8px 20px; border-radius: 20px; font-weight: bold; text-transform: uppercase; }
          .btn { display: inline-block; background: #4facfe; color: white; padding: 12px 30px; border-radius: 5px; text-decoration: none; margin-top: 20px; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📦 Order Update</h1>
            <p>Order #${order.orderNumber}</p>
          </div>
          <div class="content">
            <h2>Hi ${name}!</h2>
            <p>Your order status has been updated.</p>
            <p>Current Status: <span class="status-badge">${newStatus}</span></p>
            ${order.trackingNumber ? `<p><strong>Tracking Number:</strong> ${order.trackingNumber}</p>` : ''}
            ${newStatus === 'shipped' ? '<p>Your order is on its way! You should receive it within 3-7 business days.</p>' : ''}
            ${newStatus === 'delivered' ? '<p>Your order has been delivered! We hope you love it. Consider leaving a review.</p>' : ''}
            <a href="${process.env.CLIENT_URL}/orders/${order._id}" class="btn">Track Your Order</a>
          </div>
          <div class="footer">
            <p>&copy; ${new Date().getFullYear()} ${process.env.FROM_NAME}. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  }),
};

// ─── Send Email Function ───────────────────────────────────────────────────
const sendEmail = async (options) => {
  const transporter = createTransporter();

  let mailOptions;

  if (options.template && emailTemplates[options.template]) {
    const template = emailTemplates[options.template](...(options.templateData || []));
    mailOptions = {
      from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
      to: options.to,
      subject: options.subject || template.subject,
      html: template.html,
    };
  } else {
    mailOptions = {
      from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html,
    };
  }

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent: ${info.messageId}`);
    return info;
  } catch (error) {
    console.error('❌ Email sending failed:', error.message);
    throw new Error(`Failed to send email: ${error.message}`);
  }
};

module.exports = { sendEmail, emailTemplates };
