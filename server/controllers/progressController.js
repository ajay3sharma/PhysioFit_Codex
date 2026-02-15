const PlanProgress = require("../models/PlanProgress");
const TreatmentPlan = require("../models/TreatmentPlan");
const asyncHandler = require("../utils/asyncHandler");

const createProgress = asyncHandler(async (req, res) => {
  const { completed = true, painLevel, notes, exerciseName = "General plan completion", completedAt } = req.body;

  const plan = await TreatmentPlan.findById(req.params.id);
  if (!plan) {
    return res.status(404).json({ message: "Plan not found" });
  }

  if (plan.patientId.toString() !== req.user.id) {
    return res.status(403).json({ message: "Patients can submit progress for their own plans only" });
  }

  const progress = await PlanProgress.create({
    planId: plan._id,
    patientId: req.user.id,
    exerciseName,
    completed,
    painLevel,
    notes,
    completedAt: completedAt || new Date()
  });

  return res.status(201).json({ progress });
});

module.exports = { createProgress };