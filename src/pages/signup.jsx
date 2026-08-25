import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SignUp() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const form = e.target;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (password !== confirmPassword) {
      setError("Passwords don't match.");
      return;
    }

    setLoading(true);
    // Placeholder — replace with real Firebase Auth sign-up call
    setTimeout(() => {
      setLoading(false);
      navigate('/upload');
    }, 1000);
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-white via-gray-50 to-blue-50 opacity-60" />

      <main className="w-full max-w-md px-margin-mobile md:px-0 relative z-10">
        <div className="glass-panel rounded-xl p-md md:p-lg flex flex-col items-center">
          <div className="mb-lg flex flex-col items-center">
            <div className="w-16 h-16 bg-primary-container text-white rounded-full flex items-center justify-center mb-sm shadow-sm">
              <span className="material-symbols-outlined text-4xl">edit_document</span>
            </div>
            <h1 className="text-2xl font-semibold text-on-background mb-xs">LectureScribe</h1>
            <p className="text-on-surface-variant text-center">Create your account to get started.</p>
          </div>

          <form className="w-full space-y-sm flex flex-col" onSubmit={handleSubmit}>
            <div className="flex flex-col space-y-xs">
              <label className="text-sm font-medium text-on-background" htmlFor="name">Full Name</label>
              <input
                className="w-full bg-white border border-outline-variant rounded-lg px-sm py-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                id="name"
                name="name"
                placeholder="Ernestina Agyekum"
                required
                type="text"
              />
            </div>
            <div className="flex flex-col space-y-xs">
              <label className="text-sm font-medium text-on-background" htmlFor="email">Email</label>
              <input
                className="w-full bg-white border border-outline-variant rounded-lg px-sm py-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                id="email"
                name="email"
                placeholder="student@university.edu"
                required
                type="email"
              />
            </div>
            <div className="flex flex-col space-y-xs">
              <label className="text-sm font-medium text-on-background" htmlFor="password">Password</label>
              <input
                className="w-full bg-white border border-outline-variant rounded-lg px-sm py-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                id="password"
                name="password"
                placeholder="••••••••"
                required
                type="password"
                minLength={8}
              />
            </div>
            <div className="flex flex-col space-y-xs">
              <label className="text-sm font-medium text-on-background" htmlFor="confirmPassword">Confirm Password</label>
              <input
                className="w-full bg-white border border-outline-variant rounded-lg px-sm py-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="••••••••"
                required
                type="password"
                minLength={8}
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              className="w-full bg-primary text-white font-medium rounded-lg py-sm px-md hover:opacity-90 active:scale-95 transition-all mt-sm disabled:opacity-70"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="w-full flex items-center my-md">
            <div className="flex-grow border-t border-outline-variant"></div>
            <span className="px-sm text-xs text-on-surface-variant">OR</span>
            <div className="flex-grow border-t border-outline-variant"></div>
          </div>

          <div className="w-full flex flex-col space-y-sm">
            <button className="w-full flex items-center justify-center bg-white border border-outline-variant rounded-lg py-sm px-md hover:bg-gray-50 active:scale-95 transition-all">
              <svg className="w-5 h-5 mr-sm" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span className="text-sm font-medium text-on-background">Sign up with Google</span>
            </button>
          </div>

          <div className="mt-lg text-center">
            <p className="text-on-surface-variant">
              Already have an account?{' '}
              <a className="text-primary font-medium hover:underline" href="#" onClick={(e) => { e.preventDefault(); navigate('/login'); }}>
                Sign in
              </a>
            </p>
          </div>
        </div>
      </main>

      <footer className="absolute bottom-md w-full text-center z-10">
        <p className="text-xs text-on-surface-variant opacity-70">
          © 2026 LectureScribe. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default SignUp;