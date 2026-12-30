const mongoose = require('mongoose');

const DataSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, required: true },
    payable: { type: Number, required: true },
    cus_details: { type: Array, required: true },
    ship_details: { type: Array, required: true },
    tran_id: { type: String, required: true },
    val_id: { type: String, default: true },
    delivery_status: {
      type: String,
      required: true,
      enum: ['pending', 'cancelled', 'delivered'],
      default: 'pending',
    },
    payment_status: {
      type: String,
      required: true,
      enum: ['pending', 'success', 'cancelled', 'failed'],
      default: 'pending',
    },
    val: { type: String, required: true },
    total: { type: Number, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const invoiceModel = mongoose.model('invoice', DataSchema);
module.exports = invoiceModel;
