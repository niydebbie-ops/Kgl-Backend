const mongoose = require('mongoose');

const cashSaleSchema = new mongoose.Schema({
  produceName: { type: String, required: true },
  tonnageKg: { type: Number, required: true, min: 100 },
  amountPaid: { type: Number, required: true, min: 10000 },
  buyerName: { type: String, required: true, minlength: 2 },
  salesAgentName: { type: String, required: true, minlength: 2 },
  date: { type: Date, required: true },
  time: { type: String, required: true },
}, { timestamps: true });

const creditSaleSchema = new mongoose.Schema({
  buyerName: { type: String, required: true, minlength: 2 },
  nationalId: { type: String, required: true, match: /^[A-Z0-9]{13}$/ }, // Example NIN format
  location: { type: String, required: true, minlength: 2 },
  contact: { type: String, required: true, match: /^(\+256|0)[0-9]{9}$/ },
  amountDue: { type: Number, required: true, min: 10000 },
  salesAgentName: { type: String, required: true, minlength: 2 },
  dueDate: { type: Date, required: true },
  produceName: { type: String, required: true },
  produceType: { type: String, required: true },
  tonnageKg: { type: Number, required: true, min: 100 },
  dispatchDate: { type: Date, required: true },
}, { timestamps: true });

const CashSale = mongoose.model('CashSale', cashSaleSchema);
const CreditSale = mongoose.model('CreditSale', creditSaleSchema);

module.exports = { CashSale, CreditSale };
