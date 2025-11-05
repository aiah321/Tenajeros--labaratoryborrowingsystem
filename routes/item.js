const express = require("express");
const router = express.Router();

// Import model
const { Item } = require("../models");

// Routes

// Add new item
router.post("/new", async (req, res) => {
    try {
        const item = req.body;
        await Item.create(item);
        res.status(200).send({
            message: "Successfully created",
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred during adding new item",
            error,
        });
    }
});

// Get all items
router.get("/", async (req, res) => {
    try {
        const listOfItem = await Item.findAll();
        res.status(200).json(listOfItem);
    } catch (error) {
        res.status(500).send({
            message: "An error occurred while retrieving item data",
            error,
        });
    }
});

// Update an item
router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { name } = req.body;  // Assuming only 'name' is being updated; add more fields if needed
        const updateItem = await Item.update(
            {
                name: name,
            },
            { where: { id: id } }
        );
        res.status(200).send({
            message: "Successfully updated",
            data: updateItem,
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred when updating item record",
            error,
        });
    }
});

// Delete an item (added for completeness, matching your borrowing routes)
router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const deletedItem = await Item.destroy({
            where: { id: id },
        });
        res.status(200).send({
            message: "Deleted successfully",
            item: deletedItem,
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred while deleting item data",
            error,
        });
    }
});

module.exports = router;

