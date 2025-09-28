const express = require("express");
const router = express.Router();

const createContact = require("../controllers/contacts/contact.controller");

const authMiddleware = require("../middlewares/auth.middleware");

// Create a new contact message
router.post("/create-contact", createContact);

module.exports = router;
