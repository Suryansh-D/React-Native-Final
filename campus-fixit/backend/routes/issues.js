const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Issue = require('../models/Issue');
const { protect, admin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// @route   POST /api/issues
// @desc    Create a new issue
// @access  Private
router.post('/', protect, upload.single('photo'), [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('category').isIn(['Electrical', 'Water', 'Internet', 'Infrastructure']).withMessage('Invalid category'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, category, location } = req.body;

    const issue = await Issue.create({
      title,
      description,
      category,
      location,
      photo: req.file ? req.file.filename : null,
      user: req.user._id
    });

    const populatedIssue = await Issue.findById(issue._id).populate('user', 'name email');
    
    res.status(201).json(populatedIssue);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/issues
// @desc    Get all issues (with filters)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { category, status, myIssues } = req.query;
    
    let query = {};
    
    // Filter by user's own issues
    if (myIssues === 'true') {
      query.user = req.user._id;
    }
    
    // Filter by category
    if (category && category !== 'All') {
      query.category = category;
    }
    
    // Filter by status
    if (status && status !== 'All') {
      query.status = status;
    }

    const issues = await Issue.find(query)
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.json(issues);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/issues/:id
// @desc    Get single issue by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id).populate('user', 'name email');
    
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    res.json(issue);
  } catch (error) {
    console.error(error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Issue not found' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/issues/:id
// @desc    Update issue (admin only - status & remarks)
// @access  Private/Admin
router.put('/:id', protect, async (req, res) => {
  try {
    const { status, remarks } = req.body;
    
    let issue = await Issue.findById(req.params.id);
    
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    // Allow admin to update or user to update their own issue
    if (req.user.role !== 'admin' && issue.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this issue' });
    }

    // Update fields
    if (status) issue.status = status;
    if (remarks !== undefined) issue.remarks = remarks;

    await issue.save();

    const updatedIssue = await Issue.findById(issue._id).populate('user', 'name email');
    
    res.json(updatedIssue);
  } catch (error) {
    console.error(error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Issue not found' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/issues/:id
// @desc    Delete issue
// @access  Private (own issues) or Admin
router.delete('/:id', protect, async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    // Check if user owns issue or is admin
    if (issue.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this issue' });
    }

    await Issue.deleteOne({ _id: req.params.id });
    
    res.json({ message: 'Issue removed' });
  } catch (error) {
    console.error(error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Issue not found' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
