import { useMemo, useState } from "react";
import ExerciseItemEditor from "../components/ExerciseItemEditor";
import PlanCard from "../components/PlanCard";
import RoleGuard from "../components/RoleGuard";
import { useAuth } from "../hooks/useAuth";
import api from "../utils/api";

const emptyExercise = {
  name: "",
  instructions: "",
  sets: 3,
  reps: 10,
  holdSeconds: 0,
  frequency: "daily",
  videoUrl: ""
};

function DashboardPageContent() {
  const { user, hasRole } = useAuth();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const canManage = hasRole(["PHYSIO", "ADMIN"]);

  const [newPlan, setNewPlan] = useState({
    patientId: "",
    title: "",
    diagnosis: "",
    goals: "",
    exercises: [{ ...emptyExercise }]
  });

  const loadPlans = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/plans");
      setPlans(response.data.plans || []);
    } catch (requestError) {
      setError(requestError?.response?.data?.message || "Could not load plans.");
    } finally {
      setLoading(false);
    }
  };

  const addExercise = () => {
    setNewPlan((prev) => ({ ...prev, exercises: [...prev.exercises, { ...emptyExercise }] }));
  };

  const updateExercise = (idx, value) => {
    setNewPlan((prev) => ({
      ...prev,
      exercises: prev.exercises.map((exercise, index) => (index === idx ? value : exercise))
    }));
  };

  const removeExercise = (idx) => {
    setNewPlan((prev) => ({
      ...prev,
      exercises: prev.exercises.filter((_, index) => index !== idx)
    }));
  };

  const submitPlan = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      const payload = {
        patientId: newPlan.patientId,
        title: newPlan.title,
        diagnosis: newPlan.diagnosis,
        goals: newPlan.goals
          .split(",")
          .map((goal) => goal.trim())
          .filter(Boolean),
        exercises: newPlan.exercises
      };
      await api.post("/plans", payload);
      setMessage("Plan created successfully.");
      setNewPlan({ patientId: "", title: "", diagnosis: "", goals: "", exercises: [{ ...emptyExercise }] });
      loadPlans();
    } catch (requestError) {
      setError(requestError?.response?.data?.message || "Failed to create plan.");
    }
  };

  const deletePlan = async (planId) => {
    setMessage("");
    setError("");
    try {
      await api.delete(`/plans/${planId}`);
      setMessage("Plan deleted.");
      setPlans((prev) => prev.filter((plan) => plan._id !== planId));
    } catch (requestError) {
      setError(requestError?.response?.data?.message || "Could not delete plan.");
    }
  };

  const submitProgress = async (planId) => {
    setMessage("");
    setError("");
    try {
      await api.post(`/plans/${planId}/progress`, { completed: true, notes: "Completed today's set." });
      setMessage("Progress submitted.");
    } catch (requestError) {
      setError(requestError?.response?.data?.message || "Could not submit progress.");
    }
  };

  const roleLabel = useMemo(() => user?.roles?.join(", ") || "Unknown", [user]);

  return (
    <section className="space-y-6">
      <header className="rounded-xl border border-border bg-card p-5">
        <h1 className="font-heading text-2xl font-semibold">Dashboard</h1>
        <p className="text-text-muted">Role: {roleLabel}</p>
      </header>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={loadPlans} className="rounded-md border border-border px-3 py-2 text-sm hover:bg-surface">
          {loading ? "Loading..." : "Load Plans"}
        </button>
      </div>

      {message ? <p className="text-sm text-success">{message}</p> : null}
      {error ? <p className="text-sm text-error">{error}</p> : null}

      {canManage ? (
        <form onSubmit={submitPlan} className="space-y-3 rounded-xl border border-border bg-card p-5">
          <h2 className="font-heading text-xl font-semibold">Create Treatment Plan</h2>
          <div className="grid gap-2 md:grid-cols-2">
            <input
              type="text"
              placeholder="Patient ID"
              value={newPlan.patientId}
              onChange={(e) => setNewPlan((prev) => ({ ...prev, patientId: e.target.value }))}
              className="rounded-md border border-border px-3 py-2"
              required
            />
            <input
              type="text"
              placeholder="Plan title"
              value={newPlan.title}
              onChange={(e) => setNewPlan((prev) => ({ ...prev, title: e.target.value }))}
              className="rounded-md border border-border px-3 py-2"
              required
            />
          </div>
          <input
            type="text"
            placeholder="Diagnosis"
            value={newPlan.diagnosis}
            onChange={(e) => setNewPlan((prev) => ({ ...prev, diagnosis: e.target.value }))}
            className="w-full rounded-md border border-border px-3 py-2"
            required
          />
          <input
            type="text"
            placeholder="Goals (comma separated)"
            value={newPlan.goals}
            onChange={(e) => setNewPlan((prev) => ({ ...prev, goals: e.target.value }))}
            className="w-full rounded-md border border-border px-3 py-2"
          />

          <div className="space-y-2">
            {newPlan.exercises.map((exercise, idx) => (
              <ExerciseItemEditor
                key={`exercise-${idx}`}
                index={idx}
                exercise={exercise}
                onChange={(value) => updateExercise(idx, value)}
                onRemove={() => removeExercise(idx)}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button type="button" onClick={addExercise} className="rounded-md border border-border px-3 py-2 text-sm hover:bg-surface">
              Add Exercise
            </button>
            <button type="submit" className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-white hover:bg-primary-dark">
              Save Plan
            </button>
          </div>
        </form>
      ) : null}

      <section className="grid gap-3">
        {plans.map((plan) => (
          <PlanCard key={plan._id} plan={plan} canManage={canManage} onDelete={deletePlan} onProgress={submitProgress} />
        ))}
        {!plans.length && !loading ? <p className="text-sm text-text-muted">No plans loaded yet.</p> : null}
      </section>
    </section>
  );
}

function DashboardPage() {
  return (
    <RoleGuard>
      <DashboardPageContent />
    </RoleGuard>
  );
}

export default DashboardPage;