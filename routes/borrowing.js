const express = require("express");
const router = express.Router();

// Import model
const { Borrowing } = require("../models");

// Routes

// Add new borrowing record
router.post("/new", async (req, res) => {
    try {
        const borrowing = req.body;
        await Borrowing.create(borrowing);
        res.status(200).send({
            message: "Successfully created",
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred during adding new borrowing record",
            error,
        });
    }
});

// Get all borrowing records
router.get("/", async (req, res) => {
    try {
        const listOfBorrowing = await Borrowing.findAll();
        res.status(200).json(listOfBorrowing);
    } catch (error) {
        res.status(500).send({
            message: "An error occurred while retrieving borrowing data",
            error,
        });
    }
});

// Update a borrowing record
router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { borrowdate, returndate } = req.body;
        const updateBorrowing = await Borrowing.update(
            {
                borrowdate: borrowdate,
                returndate: returndate,
            },
            { where: { id: id } }
        );
        res.status(200).send({
            message: "Successfully updated",
            data: updateBorrowing,
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred when updating borrowing record",
            error,
        });
    }
});

// Delete a borrowing record
router.delete("/:id", async (req, res) => {  // Changed from "/:ID" to "/:id" for consistency
    try {
        const id = req.params.id;  // Now matches the param name
        const deletedBorrowing = await Borrowing.destroy({
            where: { id: id },
        });
        res.status(200).send({
            message: "Deleted successfully",
            borrowing: deletedBorrowing,
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred while deleting borrowing data",
            error,
        });
    }
});

// Export the router (this was missing!)
module.exports = router;
