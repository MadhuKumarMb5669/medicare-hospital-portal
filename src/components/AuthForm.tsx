import React, { useState } from 'react';
import { auth, googleProvider } from '../lib/firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup 
} from 'firebase/auth';
import { FileText } from 'lucide-react';
import doctorImg from '../assets/images/doctor_login_1779519944622.png';

export function AuthForm({ defaultRole = 'patient' }: { defaultRole?: 'patient' | 'doctor' }) {
  const [loginRole, setLoginRole] = useState<'patient' | 'doctor'>(defaultRole);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const passwordRules = {
    minLength: password.length >= 8,
    hasNum: /\d/.test(password),
    hasUpper: /[A-Z]/.test(password),
    hasLower: /[a-z]/.test(password),
    hasSpecial: /[^A-Za-z0-9]/.test(password)
  };

  const isPasswordValid = Object.values(passwordRules).every(Boolean);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!isLogin && !isPasswordValid) {
      setError('Please ensure your password meets all requirements.');
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    } catch (err: any) {
      if (err.code === 'auth/operation-not-allowed') {
        setError('Email/Password registration is disabled in Firebase. Go to Firebase Console -> Authentication -> Sign-in method, and enable "Email/Password".');
      } else {
        setError(err.message || 'Authentication failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      if (err.code === 'auth/unauthorized-domain') {
        setError('To use Google Login, add these domains to Firebase Console > Authentication > Settings > Authorized Domains: ' + window.location.hostname);
      } else if (err.code === 'auth/popup-blocked') {
        setError('Login popup was blocked by your browser. Please allow popups for this site or open the app in a new tab using the top-right button.');
      } else if (err.code === 'auth/popup-closed-by-user') {
        setError('Login popup was closed before finishing.');
      } else {
        setError(err.message || 'Google sign-in failed. Try opening the app in a new tab.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row bg-white border border-gray-200 rounded-3xl shadow-xl overflow-hidden">
      {/* Form Section */}
      <div className="w-full md:w-1/2 p-10 lg:p-14 flex flex-col justify-center">
        <div className="flex bg-gray-100 p-1 rounded-xl mb-8">
          <button 
            type="button"
            onClick={() => setLoginRole('patient')} 
            className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition border text-center ${loginRole === 'patient' ? 'bg-white border-gray-200 text-blue-600 shadow-sm' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            Patient Login
          </button>
          <button 
            type="button"
            onClick={() => { setLoginRole('doctor'); setIsLogin(true); }} 
            className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition border text-center ${loginRole === 'doctor' ? 'bg-white border-gray-200 text-blue-600 shadow-sm' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            Doctor Login
          </button>
        </div>

        <div className="text-center md:text-left mb-8">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto md:mx-0 mb-6">
            <FileText size={24} />
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-2">
            {loginRole === 'doctor' ? 'Doctor Portal' : (isLogin ? 'Welcome Back' : 'Create Account')}
          </h2>
          <p className="text-gray-500 font-medium">
            {loginRole === 'doctor' 
              ? 'Sign in to access your administrative dashboard.' 
              : (isLogin ? 'Sign in to access your portal and book appointments.' : 'Sign up to get started with your care.')}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {error && <div className="p-3 bg-red-100 text-red-700 rounded-xl text-sm font-medium">{error}</div>}
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Email address</label>
            <input 
              required 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 font-medium focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition" 
              placeholder="name@example.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
            <input 
              required 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 font-medium focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition" 
              placeholder="••••••••"
            />
          </div>

          {!isLogin && (
            <div className="text-xs text-gray-600 bg-gray-50 rounded-lg p-4 space-y-2 border border-gray-200 mt-2">
              <p className="font-bold text-gray-700 mb-1">Password must contain at least:</p>
              <ul className="space-y-1">
                <li className={`flex items-center gap-2 ${passwordRules.minLength ? 'text-green-600' : 'text-gray-500'}`}>
                  <span className={passwordRules.minLength ? 'font-bold' : ''}>✓</span> 8 characters long
                </li>
                <li className={`flex items-center gap-2 ${passwordRules.hasUpper ? 'text-green-600' : 'text-gray-500'}`}>
                  <span className={passwordRules.hasUpper ? 'font-bold' : ''}>✓</span> 1 uppercase letter
                </li>
                <li className={`flex items-center gap-2 ${passwordRules.hasLower ? 'text-green-600' : 'text-gray-500'}`}>
                  <span className={passwordRules.hasLower ? 'font-bold' : ''}>✓</span> 1 lowercase letter
                </li>
                <li className={`flex items-center gap-2 ${passwordRules.hasNum ? 'text-green-600' : 'text-gray-500'}`}>
                  <span className={passwordRules.hasNum ? 'font-bold' : ''}>✓</span> 1 number
                </li>
                <li className={`flex items-center gap-2 ${passwordRules.hasSpecial ? 'text-green-600' : 'text-gray-500'}`}>
                  <span className={passwordRules.hasSpecial ? 'font-bold' : ''}>✓</span> 1 special character symbol
                </li>
              </ul>
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition mt-4 disabled:opacity-50 shadow-md shadow-blue-500/20"
          >
            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')}
          </button>
        </form>

        <>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-sm font-medium text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="mt-8 w-full py-4 bg-white border-2 border-gray-100 text-gray-700 hover:border-gray-200 rounded-xl font-bold transition flex items-center justify-center gap-3 shadow-sm"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google logo" className="w-5 h-5" referrerPolicy="no-referrer" />
            Continue with Google
          </button>
        </>

        {loginRole !== 'doctor' && (
          <p className="text-center text-sm mt-8 text-gray-600 font-medium">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button type="button" onClick={() => setIsLogin(!isLogin)} className="text-blue-600 font-bold hover:underline">
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        )}
      </div>

      {/* Image Section */}
      <div className="hidden md:block w-1/2 relative bg-blue-50">
        <img 
          src={doctorImg} 
          alt="Professional Doctor" 
          className="w-full h-full object-cover absolute inset-0"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
          <h3 className="text-2xl font-bold mb-2">Modern Care</h3>
          <p className="text-blue-50 font-medium text-sm max-w-sm">
            Access your health records, message your doctor, and schedule appointments all in one convenient place.
          </p>
        </div>
      </div>
    </div>
  );
}
