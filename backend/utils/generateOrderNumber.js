// ─── Generate Unique Order Number ─────────────────────────────────────────
const generateOrderNumber = () => {
  const year = new Date().getFullYear();
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `ORD-${year}-${timestamp}${random}`;
};

module.exports = generateOrderNumber;
