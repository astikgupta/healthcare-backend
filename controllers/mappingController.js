const Mapping = require("../models/Mapping");
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");

// Assign doctor to patient
exports.assignDoctor = async (req, res) => {
  try {
    const { patientId, doctorId } = req.body;

    const mapping = await Mapping.create({ patientId, doctorId });
    res.status(201).json({ message: "Doctor assigned successfully", mapping });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all mappings
exports.getAllMappings = async (req, res) => {
  try {
    const mappings = await Mapping.findAll({
      include: [Patient, Doctor],
    });
    res.json(mappings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get doctors for a patient
exports.getDoctorsForPatient = async (req, res) => {
  try {
    const { patientId } = req.params;
    const mappings = await Mapping.findAll({
      where: { patientId },
      include: [Doctor],
    });
    res.json(mappings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Remove doctor from patient
exports.removeMapping = async (req, res) => {
  try {
    const { id } = req.params;
    const mapping = await Mapping.findByPk(id);
    if (!mapping) return res.status(404).json({ message: "Mapping not found" });

    await mapping.destroy();
    res.json({ message: "Doctor removed from patient" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};exports.assignDoctor = async (req, res) => {
  try {
    const { patientId, doctorId } = req.body;
    console.log("Assigning doctor:", patientId, doctorId);

    const mapping = await Mapping.create({ patientId, doctorId });
    res.status(201).json({ message: "Doctor assigned successfully", mapping });
  } catch (err) {
    console.error("Error in assignDoctor:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

