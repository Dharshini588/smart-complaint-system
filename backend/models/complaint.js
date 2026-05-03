// Complaint model
const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
  status: { type: String, enum: ['Pending', 'In Progress', 'Resolved'], default: 'Pending' },
  proof: { type: String }, // file path or URL
  assignedTo: { type: String }, // team/department assigned to
  location: { type: String }, // location reported by student
  response: { type: String }, // admin response/notes
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);
