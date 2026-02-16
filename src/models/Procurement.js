const mongoose = require('mongoose');

const procurementSchema = new mongoose.Schema({
  produceName: {
    type: String,
    required: true,
    match: /^[a-zA-Z0-9\s]+$/,
  },
  produceType: {
    type: String,
    required: true,
    minlength: 2,
    match: /^[a-zA-Z\s]+$/,
  },
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  tonnageKg: {
    type: Number,
    required: true,
    min: 100,
  },
  costUgx: {
    type: Number,
    required: true,
    min: 10000,
  },
  dealerName: {
    type: String,
    required: true,
    minlength: 2,
    match: /^[a-zA-Z0-9\s]+$/,
  },
  branch: {
    type: String,
    enum: ['Maganjo', 'Matugga'],
    required: true,
  },
  contact: {
    type: String,
    required: true,
    match: /^(\+256|0)[0-9]{9}$/, // Ugandan phone format
  },
  sellingPrice: {
    type: Number,
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('Procurement', procurementSchema);
