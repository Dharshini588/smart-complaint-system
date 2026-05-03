
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const Form = require('./models/Form');

const authRoutes = require('./routes/auth');
const complaintRoutes = require('./routes/complaint');

const app = express();
app.use(express.json());
app.use(cors());

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });


// --- FORM APIs ---
app.post('/forms', async (req, res) => {
  const form = new Form(req.body);
  await form.save();
  res.json(form);
});

app.get('/forms', async (req, res) => {
  const forms = await Form.find();
  res.json(forms);
});

app.get('/forms/:category', async (req, res) => {
  const form = await Form.findOne({ category: req.params.category });
  res.json(form);
});

app.put('/forms/:id', async (req, res) => {
  const form = await Form.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(form);
});

app.delete('/forms/:id', async (req, res) => {
  await Form.findByIdAndDelete(req.params.id);
  res.json({ message: 'Form deleted' });
});

// --- Modular Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);

app.listen(5000, () => console.log('Server running on port 5000'));
