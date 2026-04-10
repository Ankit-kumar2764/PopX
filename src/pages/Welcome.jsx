import { useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <header className="mobile-header text-center">
        <div className="inline-flex items-center justify-center rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-violet-200 backdrop-blur-sm">
          PopX</div>
        <h1 className="page-title font-semibold text-slate-100">Welcome to PopX</h1>
        <p className="max-w-md text-sm leading-7 text-slate-300">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explore your new agency workflow with PopX.
        </p>
      </header>

      <div className="space-y-4">
        <Button onClick={() => navigate('/signup')}>Create Account</Button>
        <Button className="bg-gradient-to-r from-[#6d28d9] via-[#8b5cf6] to-[#a855f7]" onClick={() => navigate('/login')}>
          Already Registered? Login
        </Button>
      </div>
    </div>
  );
}

export default Welcome;
