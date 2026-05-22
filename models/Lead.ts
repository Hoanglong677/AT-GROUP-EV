import mongoose, { Schema, model, models } from 'mongoose';

const LeadSchema = new Schema({
  name: { type: String, default: 'Khách hàng tiềm năng' },
  phone: { type: String, required: true },
  note: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

const Lead = models.Lead || model('Lead', LeadSchema);
export default Lead;