const express = require("express");
const router = express.Router();
const doctorController = require("../controllers/doctorController");
const authMiddleware = require("../middleware/authMiddleware");

// Protected Routes
router.post("/", authMiddleware, doctorController.createDoctor);
router.get("/", authMiddleware, doctorController.getDoctors);
router.get("/:id", authMiddleware, doctorController.getDoctorById);
router.delete("/:id", authMiddleware, doctorController.deleteDoctor);

module.exports = router;
