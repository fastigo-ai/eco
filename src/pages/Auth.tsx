import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });
  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isLogin) {
        const success = await login(formData.email, formData.password);
        if (success) {
          toast({ title: "Welcome back!", description: "You have successfully signed in." });
          navigate(redirect === 'checkout' ? '/checkout' : redirect);
        } else {
          toast({ title: "Error", description: "Invalid email or password.", variant: "destructive" });
        }
      } else {
        if (formData.password !== formData.confirmPassword) {
          toast({ title: "Error", description: "Passwords do not match.", variant: "destructive" });
          setIsLoading(false);
          return;
        }
        const success = await signup(formData.email, formData.password, formData.name);
        if (success) {
          toast({ title: "Welcome!", description: "Your account has been created." });
          navigate(redirect === 'checkout' ? '/checkout' : redirect);
        } else {
          toast({ title: "Error", description: "Could not create account.", variant: "destructive" });
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 lg:pt-28 min-h-[80vh] flex items-center">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-md mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h1 className="font-display text-3xl md:text-4xl mb-4">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h1>
              <p className="text-muted-foreground text-sm">
                {isLogin 
                  ? 'Sign in to access your account and continue shopping' 
                  : 'Join us to enjoy exclusive benefits and personalized shopping'}
              </p>
            </motion.div>

            <motion.form
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {!isLogin && (
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={handleInputChange}
                    required={!isLogin}
                    className="w-full p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none transition-colors"
                  />
                </div>
              )}

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none transition-colors"
                />
              </div>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Password *"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  minLength={6}
                  className="w-full p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none transition-colors pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {!isLogin && (
                <div>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password *"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required={!isLogin}
                    minLength={6}
                    className="w-full p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none transition-colors"
                  />
                </div>
              )}

              {isLogin && (
                <div className="text-right">
                  <button type="button" className="text-xs underline hover:text-muted-foreground transition-colors">
                    Forgot Password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-foreground text-background text-xs tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors disabled:opacity-50"
              >
                {isLoading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
              </button>

              <div className="text-center text-sm">
                <span className="text-muted-foreground">
                  {isLogin ? "Don't have an account? " : "Already have an account? "}
                </span>
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="underline hover:text-muted-foreground transition-colors"
                >
                  {isLogin ? 'Create one' : 'Sign in'}
                </button>
              </div>
            </motion.form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-12 pt-8 border-t border-border"
            >
              <h3 className="text-xs tracking-wider uppercase text-center mb-6">Benefits of Creating an Account</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-foreground rounded-full" />
                  Faster checkout with saved addresses
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-foreground rounded-full" />
                  Track orders and view purchase history
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-foreground rounded-full" />
                  Early access to new collections and sales
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1 h-1 bg-foreground rounded-full" />
                  Save items to your wishlist
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Auth;
