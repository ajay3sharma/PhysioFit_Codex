const express = require("express");
const { body, param } = require("express-validator");
const { createPlan, getPlans, getPlanById, updatePlan, deletePlan } = require("../controllers/planController");
const { createProgress } = require("../controllers/progressController");
const { protect } = require("../middleware/auth");
const { requireRoles } = require("../middleware/requireRoles");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.use(protect);

const planValidators = [
  body("patientId").isMongoId().withMessage("patientId must be a valid mongo id"),
  body("title").trim().isLength({ min: 3, max: 120 }).withMessage("title must be 3-120 characters"),
  body("diagnosis").trim().isLength({ min: 3, max: 300 }).withMessage("diagnosis must be 3-300 characters"),
  body("goals").optional().isArray().withMessage("goals must be an array"),
  body("status").optional().isIn(["DRAFT", "ACTIVE", "ARCHIVED"]),
  body("exercises").isArray({ min: 1 }).withMessage("at least one exercise is required"),
  body("exercises.*.name").trim().isLength({ min: 2 }).withMessage("exercise name is required"),
  body("exercises.*.instructions").trim().isLength({ min: 3 }).withMessage("exercise instructions are required"),
  body("exercises.*.frequency").trim().isLength({ min: 2 }).withMessage("exercise frequency is required"),
  body("exercises.*.sets").optional().isInt({ min: 1, max: 20 }),
  body("exercises.*.reps").optional().isInt({ min: 1, max: 200 }),
  body("exercises.*.holdSeconds").optional().isInt({ min: 0, max: 600 }),
  body("exercises.*.videoUrl").optional().isURL().withMessage("videoUrl must be a valid URL")
];

router.get("/", getPlans);

router.post("/", requireRoles("PHYSIO", "ADMIN"), planValidators, validateRequest, createPlan);

router.get("/:id", [param("id").isMongoId()], validateRequest, getPlanById);

router.put(
  "/:id",
  [param("id").isMongoId(), ...planValidators.map((validator) => validator.optional())],
  validateRequest,
  requireRoles("PHYSIO", "ADMIN"),
  updatePlan
);

router.delete("/:id", [param("id").isMongoId()], validateRequest, requireRoles("PHYSIO", "ADMIN"), deletePlan);

router.post(
  "/:id/progress",
  [
    param("id").isMongoId(),
    body("exerciseName").optional().trim().isLength({ min: 2, max: 120 }),
    body("completed").optional().isBoolean(),
    body("painLevel").optional().isInt({ min: 0, max: 10 }),
    body("notes").optional().trim().isLength({ max: 500 })
  ],
  validateRequest,
  requireRoles("PATIENT"),
  createProgress
);

module.exports = router;