import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: 'no',
  });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.fullName || !form.phone || !form.email || !form.password) {
      setError('Please complete all required fields before continuing.');
      return;
    }
    setError('');
    navigate('/account');
  };

  return (
    <div className="space-y-6">
      <div className="mobile-header">
        <h1 className="page-title font-semibold text-slate-100">Create your PopX profile</h1>
        <p className="text-sm leading-7 text-slate-400">All fields marked with * are required.</p>
      </div>

      <form onSubmit={handleSubmit} className="form-grid">
        <Input
          label="Full Name"
          id="fullName"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          placeholder="Jane Doe"
          required
        />
        <Input
          label="Phone Number"
          id="phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="(123) 456-7890"
          type="tel"
          required
        />
        <Input
          label="Email Address"
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="jane@mail.com"
          type="email"
          required
        />
        <Input
          label="Password"
          id="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter your password"
          type="password"
          required
        />
        <Input
          label="Company Name"
          id="company"
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Optional"
        />

        <div className="space-y-3 rounded-3xl border border-slate-700/70 bg-slate-950/60 p-4">
          <div className="field-label">Are you an Agency?</div>
          <div className="radio-group">
            <label className="radio-option">
              <input
                type="radio"
                name="agency"
                value="yes"
                checked={form.agency === 'yes'}
                onChange={handleChange}
              />
              Yes
            </label>
            <label className="radio-option">
              <input
                type="radio"
                name="agency"
                value="no"
                checked={form.agency === 'no'}
                onChange={handleChange}
              />
              No
            </label>
          </div>
        </div>

        {error && <p className="text-sm text-rose-400">{error}</p>}

        <Button type="submit">Create Account</Button>
      </form>
    </div>
  );
}

export default Signup;
