const express = require('express');
const router = express.Router();
const Role = require('../models/Role');
const User = require('../models/User');

// Create Role
router.post('/', async (req, res) => {
    try {
        const role = new Role(req.body);
        await role.save();
        res.status(201).json(role);
    } catch (error) { res.status(400).json({ error: error.message }); }
});

// Get All Roles
router.get('/', async (req, res) => {
    try {
        const roles = await Role.find({ isDeleted: false });
        res.json(roles);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// Get Role by ID
router.get('/:id', async (req, res) => {
    try {
        const role = await Role.findOne({ _id: req.params.id, isDeleted: false });
        if (!role) return res.status(404).json({ message: "Role không tồn tại" });
        res.json(role);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// Update Role
router.put('/:id', async (req, res) => {
    try {
        const role = await Role.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            req.body,
            { new: true }
        );
        res.json(role);
    } catch (error) { res.status(400).json({ error: error.message }); }
});

// Delete Role (Xoá mềm)
router.delete('/:id', async (req, res) => {
    try {
        await Role.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.json({ message: "Đã xoá mềm Role thành công" });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// Yêu cầu 4: GET /roles/:id/users - Lấy tất cả user có role ID tương ứng
router.get('/:id/users', async (req, res) => {
    try {
        const users = await User.find({ 
            role: req.params.id, 
            isDeleted: false 
        }).populate('role');
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;