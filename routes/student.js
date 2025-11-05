const express = require("express");
const router = express.Router();

// Import model
const { Student } = require("../models");

// Routes

// Add new student
router.post("/new", async (req, res) => {
    try {
        const student = req.body;
        await Student.create(student);
        res.status(200).send({
            message: "Successfully created",
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred during adding new student",
            error,
        });
    }
});

// Get all students
router.get("/", async (req, res) => {
    try {
        const listOfStudent = await Student.findAll();
        res.status(200).json(listOfStudent);
    } catch (error) {
        res.status(500).send({
            message: "An error occurred while retrieving student data",
            error,
        });
    }
});

// Update a student
router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { name } = req.body;  // Assuming only 'name' is being updated; add more fields if needed
        const updateStudent = await Student.update(
            {
                name: name,
            },
            { where: { id: id } }
        );
        res.status(200).send({
            message: "Successfully updated",
            data: updateStudent,
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred when updating student record",
            error,
        });
    }
});

// Delete a student (added for completeness, matching your other routes)
router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const deletedStudent = await Student.destroy({
            where: { id: id },
        });
        res.status(200).send({
            message: "Deleted successfully",
            student: deletedStudent,
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred while deleting student data",
            error,
        });
    }
});

module.exports = router;
