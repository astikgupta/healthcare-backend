const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Patient = require("./Patient");
const Doctor = require("./Doctor");

const Mapping = sequelize.define("Mapping", {
  patientId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Patient,
      key: "id",
    },
  },
  doctorId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Doctor,
      key: "id",
    },
  },
});

// Relations (many-to-many)
Patient.belongsToMany(Doctor, { through: Mapping, foreignKey: "patientId" });
Doctor.belongsToMany(Patient, { through: Mapping, foreignKey: "doctorId" });

module.exports = Mapping;
