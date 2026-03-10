const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Create User
router.post('/', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).json(user);
    } catch (error) { res.status(400).json({ error: error.message }); }
});

// Get All Users (hỗ trợ query ?username=includes)
router.get('/', async (req, res) => {
    try {
        let query = { isDeleted: false };
        if (req.query.username) {
            query.username = { $regex: req.query.username, $options: 'i' };
        }
        const users = await User.find(query).populate('role');
        res.json(users);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// Get User by ID
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findOne({ _id: req.params.id, isDeleted: false }).populate('role');
        if (!user) return res.status(404).json({ message: "User không tồn tại" });
        res.json(user);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// Update User
router.put('/:id', async (req, res) => {
    try {
        const user = await User.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            req.body,
            { new: true }
        );
        res.json(user);
    } catch (error) { res.status(400).json({ error: error.message }); }
});

// Delete User (Xoá mềm)
router.delete('/:id', async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.json({ message: "Đã xoá mềm User thành công" });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// ==========================================
// Yêu cầu 2 & 3: Enable / Disable
// ==========================================

const changeUserStatus = async (req, res, targetStatus) => {
    const { email, username } = req.body;
    try {
        const user = await User.findOne({ email, username, isDeleted: false });
        if (!user) {
            return res.status(400).json({ message: "Sai thông tin email hoặc username." });
        }
        user.status = targetStatus;
        await user.save();
        res.json({ message: `Đã chuyển status thành ${targetStatus}`, user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Yêu cầu 2: POST /users/enable
router.post('/enable', (req, res) => changeUserStatus(req, res, true));

// Yêu cầu 3: POST /users/disable
router.post('/disable', (req, res) => changeUserStatus(req, res, false));

module.exports = router;