const mongoose = require("mongoose");
const TreatmentPlan = require("../models/TreatmentPlan");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

const canAccessPlan = (plan, user) => {
  const userId = user.id;
  const roles = user.roles || [];

  if (roles.includes("ADMIN")) {
    return true;
  }

  if (roles.includes("PATIENT")) {
    return plan.patientId.toString() === userId;
  }

  return plan.physioId.toString() === userId;
};

const createPlan = asyncHandler(async (req, res) => {
  const { patientId, title, diagnosis, goals = [], status, exercises } = req.body;

  if (!mongoose.Types.ObjectId.isValid(patientId)) {
    return res.status(400).json({ message: "Invalid patientId" });
  }

  const patient = await User.findById(patientId);
  if (!patient || !patient.roles.includes("PATIENT")) {
    return res.status(400).json({ message: "patientId must reference a valid patient user" });
  }

  const plan = await TreatmentPlan.create({
    patientId,
    physioId: req.user.id,
    title,
    diagnosis,
    goals,
    status,
    exercises
  });

  return res.status(201).json({ plan });
});

const getPlans = asyncHandler(async (req, res) => {
  const roles = req.user.roles || [];
  let query = {};

  if (roles.includes("PATIENT")) {
    query = { patientId: req.user.id };
  } else if (roles.includes("ADMIN")) {
    query = {};
  } else {
    query = { physioId: req.user.id };
  }

  const plans = await TreatmentPlan.find(query)
    .sort({ updatedAt: -1 })
    .populate("patientId", "name email roles")
    .populate("physioId", "name email roles");

  return res.status(200).json({ plans });
});

const getPlanById = asyncHandler(async (req, res) => {
  const plan = await TreatmentPlan.findById(req.params.id)
    .populate("patientId", "name email roles")
    .populate("physioId", "name email roles");

  if (!plan) {
    return res.status(404).json({ message: "Plan not found" });
  }

  if (!canAccessPlan(plan, req.user)) {
    return res.status(403).json({ message: "Access denied for this plan" });
  }

  return res.status(200).json({ plan });
});

const updatePlan = asyncHandler(async (req, res) => {
  const plan = await TreatmentPlan.findById(req.params.id);

  if (!plan) {
    return res.status(404).json({ message: "Plan not found" });
  }

  if (!canAccessPlan(plan, req.user) || req.user.roles.includes("PATIENT")) {
    return res.status(403).json({ message: "Not authorized to update this plan" });
  }

  const updates = ["title", "diagnosis", "goals", "status", "exercises"];
  for (const key of updates) {
    if (Object.prototype.hasOwnProperty.call(req.body, key)) {
      plan[key] = req.body[key];
    }
  }

  await plan.save();
  return res.status(200).json({ plan });
});

const deletePlan = asyncHandler(async (req, res) => {
  const plan = await TreatmentPlan.findById(req.params.id);

  if (!plan) {
    return res.status(404).json({ message: "Plan not found" });
  }

  if (!canAccessPlan(plan, req.user) || req.user.roles.includes("PATIENT")) {
    return res.status(403).json({ message: "Not authorized to delete this plan" });
  }

  await plan.deleteOne();
  return res.status(200).json({ message: "Plan deleted" });
});

module.exports = { createPlan, getPlans, getPlanById, updatePlan, deletePlan };