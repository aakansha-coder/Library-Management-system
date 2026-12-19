const express = require("express");
const users = require("../data/users.json");

const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        data: users
    });
});

router.get("/:id", (req, res) => {
    const user = users.find((each) => each.id === Number(req.params.id));

    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User Not Found ${req.params.id}`
        });
    }

    res.status(200).json({
        success: true,
        data: user
    });
});

router.post("/", (req, res) => {
    const { id, name, email, role } = req.body;
    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId < 1 || !name || !email || !role) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid id, name, email, and role"
        });
    }

    if (users.some((each) => each.id === numericId)) {
        return res.status(409).json({
            success: false,
            message: `User Already Exists with id: ${id}`
        });
    }

    const newUser = { id: numericId, name, email, role };
    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "User Created Successfully",
        data: newUser
    });
});

router.put("/:id", (req, res) => {
    const userIndex = users.findIndex(
        (each) => each.id === Number(req.params.id)
    );

    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `User Not Found with id: ${req.params.id}`
        });
    }

    const { data } = req.body;
    if (!data || typeof data !== "object" || Array.isArray(data) || Object.keys(data).length === 0) {
        return res.status(400).json({
            success: false,
            message: "Please provide data to update"
        });
    }

    users[userIndex] = { ...users[userIndex], ...data, id: users[userIndex].id };

    res.status(200).json({
        success: true,
        data: users[userIndex],
        message: "User Updated Successfully"
    });
});

router.delete("/:id", (req, res) => {
    const userIndex = users.findIndex(
        (each) => each.id === Number(req.params.id)
    );

    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `User Not Found for id: ${req.params.id}`
        });
    }

    users.splice(userIndex, 1);

    res.status(200).json({
        success: true,
        data: users,
        message: "User Deleted Successfully"
    });
});

module.exports = router;
