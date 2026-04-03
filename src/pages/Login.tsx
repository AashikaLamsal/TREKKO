import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface Props {
  onLogin: (user: any) => void;
  onCancel: () => void;
}

const FIXED_EMAIL = 'explorer@trekko.com';
const FIXED_PASSWORD = '123456';

const AuthRoute: React.FC<Props> = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError('');

    setTimeout(() => {
      const isValid =
        email.trim() === FIXED_EMAIL &&
        password === FIXED_PASSWORD;

      if (!isValid) {
        setError('Wrong email or password');
        setLoading(false);
        return;
      }

      setLoading(false);

      onLogin({
        id: '1',
        name: 'Explorer',
        email: FIXED_EMAIL,
      });
    }, 1000);
  };

  return (
    <div className="max-w-md mx-auto mt-20">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="explorer@trekko.com"
            className="w-full border p-4 rounded-xl"
            required
          />
        </div>

        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full border p-4 rounded-xl pr-12"
            required
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-4 top-1/2 -translate-y-1/2"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {error && (
          <p className="text-red-500 text-sm font-semibold">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-4 rounded-xl disabled:opacity-50"
        >
          {loading ? 'Checking...' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default AuthRoute;