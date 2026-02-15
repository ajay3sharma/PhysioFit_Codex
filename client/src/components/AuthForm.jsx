import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function AuthForm({ mode = "login" }) {
  const { login, register, setError, error } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const isRegister = mode === "register";

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      if (isRegister) {
        await register(form);
      } else {
        await login({ email: form.email, password: form.password });
      }
      navigate("/dashboard");
    } catch (requestError) {
      const message = requestError?.response?.data?.message || "Authentication failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="mx-auto w-full max-w-md space-y-4 rounded-xl border border-border bg-card p-6 shadow-sm">
      <h1 className="font-heading text-2xl font-semibold">{isRegister ? "Create Account" : "Login"}</h1>

      {isRegister ? (
        <div className="space-y-1">
          <label htmlFor="name" className="text-sm text-text-muted">Name</label>
          <input
            id="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            className="w-full rounded-md border border-border px-3 py-2"
          />
        </div>
      ) : null}

      <div className="space-y-1">
        <label htmlFor="email" className="text-sm text-text-muted">Email</label>
        <input
          id="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          className="w-full rounded-md border border-border px-3 py-2"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="password" className="text-sm text-text-muted">Password</label>
        <input
          id="password"
          type="password"
          required
          value={form.password}
          onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
          className="w-full rounded-md border border-border px-3 py-2"
        />
      </div>

      {error ? <p className="text-sm text-error">{error}</p> : null}

      <button type="submit" disabled={loading} className="w-full rounded-md bg-primary px-4 py-2 font-medium text-white hover:bg-primary-dark disabled:opacity-70">
        {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
      </button>

      {isRegister ? (
        <p className="text-xs text-text-muted">New users are registered as patients by default.</p>
      ) : null}
    </form>
  );
}

export default AuthForm;