import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';

function Login() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = (event) => {
    event.preventDefault();
    if (!credentials.email || !credentials.password) {
      setError('Please enter both email and password.');
      return;
    }
    setError('');
    navigate('/account');
  };

  return (
    <div className="space-y-6">
      <div className="mobile-header">
        <h1 className="page-title font-semibold text-slate-100">Welcome back</h1>
        <p className="text-sm leading-7 text-slate-400">Use your email and password to sign in to your PopX account.</p>
      </div>

      <form onSubmit={handleLogin} className="form-grid">
        <Input
          label="Email Address"
          id="loginEmail"
          name="email"
          type="email"
          value={credentials.email}
          onChange={handleChange}
          placeholder="jane@mail.com"
          required
        />
        <Input
          label="Password"
          id="loginPassword"
          name="password"
          type="password"
          value={credentials.password}
          onChange={handleChange}
          placeholder="Enter your password"
          required
        />
        {error && <p className="text-sm text-rose-400">{error}</p>}
        <Button type="submit">Login</Button>
      </form>
    </div>
  );
}

export default Login;
