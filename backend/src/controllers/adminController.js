//! Create admin

const adminModel = require('../models/adminModel');

exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;

    await adminModel.create({ email, password });
    res.status(201).json({
      success: true,
      message: 'Admin created successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.toString(),
      message: error.message,
    });
  }
};

