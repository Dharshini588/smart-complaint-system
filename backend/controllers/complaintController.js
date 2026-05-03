const Complaint = require('../models/complaint');

exports.createComplaint = async (req, res) => {
  try {
    const { category, description, priority, subcategory, location } = req.body;
    const user = req.user;
    
    const complaintData = {
      user: user.id,
      category: subcategory ? `${category} - ${subcategory}` : category,
      description,
      priority: priority || 'Medium'
    };

    // Store location separately (not in assignedTo)
    if (location) {
      complaintData.location = location;
    }

    if (req.file) {
      complaintData.proof = `/uploads/${req.file.filename}`;
    }

    const complaint = new Complaint(complaintData);
    await complaint.save();
    await complaint.populate('user', 'name email');
    
    res.status(201).json(complaint);
  } catch (err) {
    console.error('Create complaint error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getComplaints = async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { user: req.user.id };
    const complaints = await Complaint.find(filter)
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate('user', 'name email');
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    res.json(complaint);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.updateComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    res.json(complaint);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    res.json({ message: 'Complaint deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
