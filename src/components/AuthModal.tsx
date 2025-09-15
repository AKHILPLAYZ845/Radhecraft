import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Eye, EyeOff, User, Mail, Lock, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from './AuthContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Form states
  const [signInData, setSignInData] = useState({
    email: '',
    password: ''
  });
  
  const [signUpData, setSignUpData] = useState({
    displayName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const { signIn, signUp, isLoading } = useAuth();

  const validateSignUp = () => {
    const newErrors: Record<string, string> = {};
    
    if (!signUpData.displayName.trim()) {
      newErrors.displayName = 'Display name is required';
    }
    
    if (!signUpData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (signUpData.username.includes(' ')) {
      newErrors.username = 'Username cannot contain spaces';
    } else if (signUpData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }
    
    if (!signUpData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(signUpData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!signUpData.password) {
      newErrors.password = 'Password is required';
    } else if (signUpData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (signUpData.password !== signUpData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateSignIn = () => {
    const newErrors: Record<string, string> = {};
    
    if (!signInData.email.trim()) {
      newErrors.email = 'Email is required';
    }
    
    if (!signInData.password) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateSignIn()) return;
    
    const success = await signIn(signInData.email, signInData.password);
    if (success) {
      onClose();
      setSignInData({ email: '', password: '' });
      setErrors({});
    } else {
      setErrors({ submit: 'Invalid email or password' });
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateSignUp()) return;
    
    const success = await signUp(signUpData);
    if (success) {
      onClose();
      setSignUpData({
        displayName: '',
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      });
      setErrors({});
    } else {
      setErrors({ submit: 'User with this email or username already exists' });
    }
  };

  const resetForm = () => {
    setSignInData({ email: '', password: '' });
    setSignUpData({
      displayName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
    setErrors({});
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleTabChange = (tab: 'signin' | 'signup') => {
    setActiveTab(tab);
    setErrors({});
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="w-full max-w-md bg-bg-card border border-glass-border rounded-xl p-6 glass"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="neon-gradient-text">Welcome to RadheCraft</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="hover:bg-neon-blue/10"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex bg-bg-tertiary rounded-lg p-1 mb-6">
            <button
              onClick={() => handleTabChange('signin')}
              className={`flex-1 py-2 px-4 rounded-md transition-all ${
                activeTab === 'signin'
                  ? 'bg-neon-blue text-black'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => handleTabChange('signup')}
              className={`flex-1 py-2 px-4 rounded-md transition-all ${
                activeTab === 'signup'
                  ? 'bg-neon-blue text-black'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Error Message */}
          {errors.submit && (
            <div className="flex items-center space-x-2 p-3 mb-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <AlertCircle className="w-4 h-4 text-destructive" />
              <span className="text-destructive text-sm">{errors.submit}</span>
            </div>
          )}

          {/* Sign In Form */}
          {activeTab === 'signin' && (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signin-email" className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </Label>
                <Input
                  id="signin-email"
                  type="email"
                  value={signInData.email}
                  onChange={(e) => setSignInData(prev => ({ ...prev, email: e.target.value }))}
                  className={`bg-input-background border-glass-border ${errors.email ? 'border-destructive' : ''}`}
                  placeholder="Enter your email"
                />
                {errors.email && (
                  <span className="text-destructive text-sm">{errors.email}</span>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="signin-password" className="flex items-center space-x-2">
                  <Lock className="w-4 h-4" />
                  <span>Password</span>
                </Label>
                <div className="relative">
                  <Input
                    id="signin-password"
                    type={showPassword ? 'text' : 'password'}
                    value={signInData.password}
                    onChange={(e) => setSignInData(prev => ({ ...prev, password: e.target.value }))}
                    className={`bg-input-background border-glass-border pr-10 ${errors.password ? 'border-destructive' : ''}`}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <span className="text-destructive text-sm">{errors.password}</span>
                )}
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-neon-blue hover:bg-neon-blue/80 text-black"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Signing In...
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>
            </form>
          )}

          {/* Sign Up Form */}
          {activeTab === 'signup' && (
            <form onSubmit={handleSignUp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-displayname" className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>Display Name</span>
                </Label>
                <Input
                  id="signup-displayname"
                  value={signUpData.displayName}
                  onChange={(e) => setSignUpData(prev => ({ ...prev, displayName: e.target.value }))}
                  className={`bg-input-background border-glass-border ${errors.displayName ? 'border-destructive' : ''}`}
                  placeholder="Your display name"
                />
                {errors.displayName && (
                  <span className="text-destructive text-sm">{errors.displayName}</span>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-username" className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>Username</span>
                </Label>
                <Input
                  id="signup-username"
                  value={signUpData.username}
                  onChange={(e) => setSignUpData(prev => ({ ...prev, username: e.target.value }))}
                  className={`bg-input-background border-glass-border ${errors.username ? 'border-destructive' : ''}`}
                  placeholder="Choose a username"
                />
                {errors.username && (
                  <span className="text-destructive text-sm">{errors.username}</span>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-email" className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </Label>
                <Input
                  id="signup-email"
                  type="email"
                  value={signUpData.email}
                  onChange={(e) => setSignUpData(prev => ({ ...prev, email: e.target.value }))}
                  className={`bg-input-background border-glass-border ${errors.email ? 'border-destructive' : ''}`}
                  placeholder="Enter your email"
                />
                {errors.email && (
                  <span className="text-destructive text-sm">{errors.email}</span>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-password" className="flex items-center space-x-2">
                  <Lock className="w-4 h-4" />
                  <span>Password</span>
                </Label>
                <div className="relative">
                  <Input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    value={signUpData.password}
                    onChange={(e) => setSignUpData(prev => ({ ...prev, password: e.target.value }))}
                    className={`bg-input-background border-glass-border pr-10 ${errors.password ? 'border-destructive' : ''}`}
                    placeholder="Create a password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <span className="text-destructive text-sm">{errors.password}</span>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-confirm-password" className="flex items-center space-x-2">
                  <Lock className="w-4 h-4" />
                  <span>Confirm Password</span>
                </Label>
                <div className="relative">
                  <Input
                    id="signup-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={signUpData.confirmPassword}
                    onChange={(e) => setSignUpData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    className={`bg-input-background border-glass-border pr-10 ${errors.confirmPassword ? 'border-destructive' : ''}`}
                    placeholder="Confirm your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <span className="text-destructive text-sm">{errors.confirmPassword}</span>
                )}
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-neon-blue hover:bg-neon-blue/80 text-black"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  'Create Account'
                )}
              </Button>
            </form>
          )}

          {/* Demo credentials hint */}
          {activeTab === 'signin' && (
            <div className="mt-4 p-3 bg-neon-blue/10 border border-neon-blue/20 rounded-lg">
              <p className="text-sm text-neon-blue mb-1">Demo Credentials:</p>
              <p className="text-xs text-gray-300">Email: john@example.com</p>
              <p className="text-xs text-gray-300">Password: any password</p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}