const mongoose = require("mongoose");

const exerciseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    instructions: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000
    },
    sets: {
      type: Number,
      min: 1,
      max: 20,
      default: 3
    },
    reps: {
      type: Number,
      min: 1,
      max: 200,
      default: 10
    },
    holdSeconds: {
      type: Number,
      min: 0,
      max: 600,
      default: 0
    },
    frequency: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    videoUrl: {
      type: String,
      trim: true,
      validate: {
        validator: (value) => !value || /^https?:\/\//i.test(value),
        message: "videoUrl must be a valid URL"
      }
    }
  },
  { _id: false }
);

const treatmentPlanSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    physioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    diagnosis: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300
    },
    goals: {
      type: [String],
      default: []
    },
    status: {
      type: String,
      enum: ["DRAFT", "ACTIVE", "ARCHIVED"],
      default: "ACTIVE"
    },
    exercises: {
      type: [exerciseSchema],
      validate: {
        validator: (items) => Array.isArray(items) && items.length > 0,
        message: "At least one exercise is required"
      }
    }
  },
  { timestamps: true }
);

const TreatmentPlan = mongoose.model("TreatmentPlan", treatmentPlanSchema);
module.exports = TreatmentPlan;