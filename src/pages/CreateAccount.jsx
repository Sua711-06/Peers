import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../auth.css'

// CreateAccount component for user registration
function CreateAccount() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Account creation submitted:', formData)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="page">
      <div className="page-shell">
        <header className="page-header">
          <h1 className="page-title">Create Account</h1>
          <p className="page-subtitle">Join PEERS and connect with other students.</p>
        </header>

        <div className="auth-center">
          <div className="auth-stack">
            <div className="card form-card">
              <form className="form" onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="username">Username</label>
                    <input
                      className="input"
                      id="username"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="Choose a username"
                      required
                    />
                  </div>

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
                      placeholder="Create a password"
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                      className="input"
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Repeat your password"
                      required
                    />
                  </div>
                </div>

                <button className="btn-primary btn-block" type="submit">
                  Create Account
                </button>

                <div className="form-footer">
                  <span className="muted">Already have an account?</span>
                  <Link to="/login" className="inline-link">
                    Log In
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

export default CreateAccount
