import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useAuth, Role } from '@/context/AuthContext';
import { Activity, ShieldCheck, User as UserIcon, ShieldAlert, Eye, EyeOff, Lock, Mail, UserPlus, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import OTPModal from '@/components/OTPModal';

const PasswordStrengthMeter = ({ password }: { password: string }) => {
  const getStrength = (pw: string) => {
    let strength = 0;
    if (pw.length > 6) strength++;
    if (pw.length > 10) strength++;
    if (/[A-Z]/.test(pw)) strength++;
    if (/[0-9]/.test(pw)) strength++;
    if (/[^A-Za-z0-9]/.test(pw)) strength++;
    return strength;
  };

  const strength = getStrength(password);
  const colors = ['#334155', '#ef4444', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6'];
  const labels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong', 'Excellent'];

  return (
    <div style={{ marginTop: '8px' }}>
      <div style={{ display: 'flex', gap: '4px', height: '4px' }}>
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: '100%',
              borderRadius: '2px',
              backgroundColor: i < strength ? colors[strength] : 'rgba(255,255,255,0.05)',
              transition: 'all 0.3s ease'
            }}
          />
        ))}
      </div>
      <p style={{ fontSize: '0.7rem', color: colors[strength], marginTop: '4px', textAlign: 'right', fontWeight: 'bold' }}>
        {password ? labels[strength] : ''}
      </p>
    </div>
  );
};

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>('user');
  
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [greeting, setGreeting] = useState('');
  
  const { login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError("Please fill out all fields.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const authError = isLogin 
        ? login(email, password)
        : login(email, password, role, name);

      if (authError) {
        setError(authError);
        setIsSubmitting(false);
      } else {
        router.push('/');
      }
    }, 1200);
  };

  const handleDemoLogin = (targetRole: Role) => {
    setError('');
    setIsSubmitting(true);
    setTimeout(() => {
      const email = targetRole === 'user' ? 'patient@demo.com' : 'worker@demo.com';
      const name = targetRole === 'user' ? 'Patient Zero' : 'Dr. Evan Wright';
      const pw = 'demo';
      let err = login(email, pw);
      if (err) err = login(email, pw, targetRole, name);
      if (err) {
        setError(err);
        setIsSubmitting(false);
      } else {
        router.push('/');
      }
    }, 800);
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#04070d', padding: '24px', position: 'relative', overflow: 'hidden'
    }}>
      <Head>
        <title>{isLogin ? 'Sign In' : 'Sign Up'} | HealthGap AI</title>
      </Head>

      {/* Dynamic Immersive Background */}
      <div className="blob-bg" style={{ top: '-10%', left: '-10%', background: 'var(--primary)', width: '600px', height: '600px', opacity: 0.15 }} />
      <div className="blob-bg" style={{ bottom: '-10%', right: '-10%', background: 'var(--secondary)', width: '500px', height: '500px', opacity: 0.1, animationDelay: '-4s' }} />
      <div className="blob-bg" style={{ top: '30%', right: '10%', background: 'var(--accent)', width: '300px', height: '300px', opacity: 0.05, animationDuration: '10s' }} />

      {showOTP && <OTPModal onClose={() => setShowOTP(false)} />}

      <AnimatePresence mode="wait">
        <motion.div
          key={isLogin ? 'login' : 'signup'}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.4, cubicBezier: [0.4, 0, 0.2, 1] }}
          className="glass"
          style={{
            width: '100%', maxWidth: '440px', padding: '40px', borderRadius: '28px',
            boxShadow: '0 40px 80px -20px rgba(0, 0, 0, 0.6), inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
            position: 'relative', zIndex: 10
          }}
        >
          {/* Header Section */}
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <motion.div 
              initial={{ scale: 0 }} 
              animate={{ scale: 1 }} 
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              style={{
                width: '64px', height: '64px', borderRadius: '18px',
                background: 'linear-gradient(135deg, var(--primary), #0072ff)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px auto', boxShadow: '0 12px 24px rgba(0, 209, 255, 0.3)'
              }}
            >
              <Activity size={32} color="white" />
            </motion.div>
            <h1 style={{ fontSize: '2rem', fontWeight: '800', margin: '0 0 8px 0', letterSpacing: '-0.03em' }} className="text-gradient-primary">
              {greeting}, {isLogin ? 'Welcome Back' : 'Get Started'}
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              {isLogin ? 'The future of remote healthcare awaits.' : 'Join 2,000+ medical professionals.'}
            </p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }}
              style={{
                padding: '14px', background: 'rgba(255, 71, 126, 0.1)', color: 'var(--secondary)', 
                borderRadius: '12px', marginBottom: '24px', fontSize: '0.85rem', 
                display: 'flex', alignItems: 'center', gap: '10px', border: '1px solid rgba(255, 71, 126, 0.2)'
              }}
            >
              <ShieldAlert size={18} /> {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            
            {!isLogin && (
              <div style={{ display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.03)', padding: '6px', borderRadius: '14px', border: '1px solid var(--surface-border)' }}>
                {['user', 'worker'].map((r) => (
                  <button 
                    key={r} type="button" onClick={() => setRole(r as Role)}
                    style={{
                      flex: 1, padding: '10px', border: 'none', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      background: role === r ? 'rgba(255,255,255,0.08)' : 'transparent',
                      color: role === r ? 'white' : 'var(--text-muted)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: role === r ? '700' : '500',
                      boxShadow: role === r ? '0 4px 12px rgba(0,0,0,0.2)' : 'none'
                    }}
                  >
                    {r === 'user' ? <UserIcon size={16} /> : <ShieldCheck size={16} />}
                    {r === 'user' ? 'Patient' : 'Specialist'}
                  </button>
                ))}
              </div>
            )}

            {!isLogin && (
              <div className="floating-group">
                <input type="text" className="floating-input" placeholder=" " value={name} id="nameIn" onChange={(e) => setName(e.target.value)} required />
                <label htmlFor="nameIn" className="floating-label">Full Name</label>
                <UserIcon size={18} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.2)' }} />
              </div>
            )}

            <div className="floating-group">
              <input type="email" className="floating-input" placeholder=" " value={email} id="emailIn" onChange={(e) => setEmail(e.target.value)} required />
              <label htmlFor="emailIn" className="floating-label">Email Address</label>
              <Mail size={18} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.2)' }} />
            </div>

            <div className="floating-group">
              <input
                type={showPassword ? "text" : "password"}
                className="floating-input"
                placeholder=" "
                value={password}
                id="pwIn"
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ paddingRight: '50px' }}
              />
              <label htmlFor="pwIn" className="floating-label">Secure Password</label>
              
              <button 
                type="button" onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              {!isLogin && <PasswordStrengthMeter password={password} />}
            </div>

            {isLogin && (
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-8px' }}>
                <button 
                  type="button" onClick={() => setShowOTP(true)}
                  style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.85rem', cursor: 'pointer', fontWeight: '600' }}
                  className="hover:text-white transition-colors"
                >
                  Forgot access code?
                </button>
              </div>
            )}

            <button type="submit" disabled={isSubmitting} className="btn-primary" style={{
              height: '58px', borderRadius: '16px', fontSize: '1.05rem', marginTop: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
            }}>
              {isSubmitting ? <div className="loading-spinner" /> : (
                <>
                  {isLogin ? 'Initialize Session' : 'Create Credentials'}
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Advanced Social Login Section */}
          <div style={{ marginTop: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.06)' }} />
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Unified Auth</span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.06)' }} />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <SocialButton icon={<svg viewBox="0 0 24 24" width="20" height="20"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>} label="Google" />
              <SocialButton icon={<ShieldCheck size={20} />} label="GitHub" />
            </div>
          </div>

          {/* Toggle Login/Signup */}
          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <button 
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.9rem' }}
              className="hover:text-primary transition-colors"
            >
              {isLogin ? (
                <span>New to HealthGap? <strong style={{ color: 'var(--primary)' }}>Create an account</strong></span>
              ) : (
                <span>Already registered? <strong style={{ color: 'var(--primary)' }}>Sign in instead</strong></span>
              )}
            </button>
          </div>

          {/* Quick Demo Access */}
          {isLogin && (
            <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.1)' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '12px', textAlign: 'center' }}>Demo Quick Access</p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => handleDemoLogin('user')} style={{ flex: 1, padding: '8px', fontSize: '0.7rem', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer' }}>Patient Demo</button>
                <button onClick={() => handleDemoLogin('worker')} style={{ flex: 1, padding: '8px', fontSize: '0.7rem', background: 'rgba(0,114,255,0.1)', border: 'none', borderRadius: '8px', color: 'var(--primary)', cursor: 'pointer' }}>Specialist Demo</button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const SocialButton = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <button style={{
    flex: 1, padding: '12px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer', transition: 'all 0.3s'
  }} onClick={() => alert(`${label} auth coming soon.`)} className="hover:bg-white/5 hover:border-white/20">
    {icon} {label}
  </button>
);
