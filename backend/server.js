import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import Employee from './models/Employee.js';
import LeaveRequest from './models/LeaveRequest.js';
import LeaveType from './models/LeaveType.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('Database connection error:', err));

// Auth Middleware
const auth = (roles = []) => (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    if (roles.length && !roles.includes(decoded.role)) {
      return res.status(403).json({ message: 'Unauthorized access role' });
    }
    next();
  } catch {
    res.status(401).json({ message: 'Token is invalid' });
  }
};

// --- AUTH ROUTES ---
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const existing = await Employee.findOne({ email });
    if (existing) return res.status(400).json({ message: 'User already exists' });
    
    const user = new Employee({ name, email, password, role });
    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Employee.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user._id, role: user.role, name: user.name }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { name: user.name, email: user.email, role: user.role } });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- LEAVE ROUTE ENDPOINTS ---
app.post('/api/leaves', auth(['Employee']), async (req, res) => {
  try {
    const leave = new LeaveRequest({ ...req.body, employeeId: req.user.id });
    await leave.save();
    res.status(201).json(leave);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/leaves/my', auth(['Employee']), async (req, res) => {
  try {
    const leaves = await LeaveRequest.find({ employeeId: req.user.id }).populate('leaveTypeId');
    res.json(leaves);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/leaves/all', auth(['HR']), async (req, res) => {
  try {
    const leaves = await LeaveRequest.find().populate('employeeId', 'name email').populate('leaveTypeId');
    res.json(leaves);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.patch('/api/leaves/:id', auth(['HR']), async (req, res) => {
  try {
    const { status } = req.body;
    const leave = await LeaveRequest.findByIdAndUpdate(req.params.id, { status, reviewedBy: req.user.id }, { new: true });
    res.json(leave);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/leave-types', auth(), async (req, res) => {
  try {
    const types = await LeaveType.find();
    res.json(types);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
