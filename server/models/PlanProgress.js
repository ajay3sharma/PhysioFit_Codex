const mongoose = require("mongoose");

const planProgressSchema = new mongoose.Schema(
  {
    planId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TreatmentPlan",
      required: true,
      index: true
    },
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    exerciseName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    completed: {
      type: Boolean,
      required: true,
      default: true
    },
    painLevel: {
      type: Number,
      min: 0,
      max: 10
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 500
    },
    completedAt: {
      type: Date,
      required: true,
      default: Date.now
    }
  },
  { timestamps: true }
);

const PlanProgress = mongoose.model("PlanProgress", planProgressSchema);
module.exports = PlanProgress;