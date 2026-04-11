import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-lg-6">
          <div className="hero-panel p-5">
            <h1 className="display-6 fw-bold">Practice interviews with confidence</h1>
            <p className="lead mb-0">
              Sign in to start mock interviews, replay recordings, and review AI-style feedback in one place.
            </p>
          </div>
        </div>
        <div className="col-lg-5 ms-lg-auto">
          <div className="card auth-card">
            <div className="card-body p-4 p-md-5">
              <h2 className="fw-bold mb-2">Login</h2>
              <p className="text-muted mb-4">Welcome back to the Mock Interview Platform.</p>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="student@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Login
                </button>
              </form>
              <p className="mt-4 mb-0 text-center">
                New here? <Link to="/signup">Create an account</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
