import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../auth.css'

// Login component for user authentication
function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Login submitted:', formData)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="page">
      <div className="page-shell">
        <header className="page-header">
          <h1 className="page-title">Log In</h1>
          <p className="page-subtitle">Welcome back — sign in to PEERS.</p>
        </header>

        <div className="auth-center">
          <div className="auth-stack">
            <div className="card form-card">
              <form className="form" onSubmit={handleSubmit}>
                <div className="form-grid single">
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input
                      className="input"
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="password">Password</label>
                    <input
                      className="input"
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Your password"
                      required
                    />
                  </div>
                </div>

                <button className="btn-primary btn-block" type="submit">
                  Log In
                </button>

                <div className="form-footer">
                  <span className="muted">Don’t have an account?</span>
                  <Link to="/create-account" className="inline-link">
                    Create Account
                  </Link>
                </div>
              </form>
            </div>

            <Link to="/" className="btn-secondary back-home">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
