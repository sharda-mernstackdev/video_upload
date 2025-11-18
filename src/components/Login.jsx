import { useState } from 'react';
import { APPROVED_EMAILS } from '../data';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      if (APPROVED_EMAILS.includes(email.toLowerCase().trim())) {
        onLogin(email);
      } else {
        setError('Access Denied. Your email is not authorized to access this platform.');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Learning Platform</h1>
          <p>Sign in to access your courses</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="form-input"
            />
          </div>

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              <p>{error}</p>
            </div>
          )}

          <button type="submit" disabled={isLoading} className="btn-primary">
            {isLoading ? 'Verifying...' : 'Sign In'}
          </button>
        </form>

        <div className="login-footer">
          <p>Access is restricted to approved users only</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
