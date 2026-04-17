import React, { useState, useEffect } from 'react';
import { useDb } from '@/context/DatabaseContext';
import { useAuth } from '@/context/AuthContext';
import { MapPin, Send, AlertTriangle, MessageSquare, Video, UserPlus, Circle, PhoneCall, Activity, Heart, ShieldPlus } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

export default function UserDashboard({ openChat }: { openChat: (workerId?: string) => void }) {
  const { submitProblem, problems, users } = useDb();
  const { user, updateProfile } = useAuth();
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [locating, setLocating] = useState(false);

  // Profile Builder State
  const [age, setAge] = useState('');
  const [address, setAddress] = useState('');
  const [contactNo, setContactNo] = useState('');

  const [isProfileIncomplete, setIsProfileIncomplete] = useState(false);

  useEffect(() => {
    if (user && (!user.age || !user.address || !user.contactNo)) {
      setIsProfileIncomplete(true);
    } else {
      setIsProfileIncomplete(false);
    }
  }, [user]);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (age && address && contactNo) {
      updateProfile({ age, address, contactNo });
      setIsProfileIncomplete(false);
    }
  };

  const myProblems = problems.filter(p => p.userId === user?.id);
  // Get all registered workers
  const availableWorkers = users.filter((u: any) => u.role === 'worker');

  const handleGetLocation = () => {
    setLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocating(false);
      }, (err) => {
        alert("Failed to get location.");
        setLocating(false);
      });
    } else {
      setLocating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !user) return;
    
    submitProblem({
      description,
      location,
      userId: user.id,
      userName: user.name
    });
    setDescription('');
    setLocation(null);
  };

  // Generate precise deterministic particles for background effect
  const [particles, setParticles] = useState([...Array(15)]);
  useEffect(() => {
    setParticles(particles.map(() => ({
      left: Math.random() * 100,
      width: Math.random() * 100 + 50,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5
    })));
  }, []);

  const healthStatsData = [
    { name: 'Completed Checkups', value: 65, color: '#00C49F' },
    { name: 'Pending Follow-ups', value: 20, color: '#FFBB28' },
    { name: 'Prescription Refills', value: 15, color: '#0088FE' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative', minHeight: '80vh' }}>
      
      {/* Profile Builder Overlay */}
      {isProfileIncomplete && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(11, 17, 33, 0.95)', zIndex: 1000, 
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          backdropFilter: 'blur(10px)', borderRadius: '16px'
        }}>
          <div className="glass" style={{ padding: '32px', maxWidth: '400px', width: '100%' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '8px', color: 'var(--primary)' }}>Complete Your Profile</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
              Please provide your details to ensure fast, reliable medical support.
            </p>
            <form onSubmit={handleProfileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Patient Name</label>
                <input type="text" value={user?.name || ''} readOnly style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', color: 'gray' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Age</label>
                <input type="number" required value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g. 34" style={{ width: '100%', padding: '12px', background: 'var(--surface-bg)', border: '1px solid var(--surface-border)', borderRadius: '8px', color: 'white' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Permanent Address</label>
                <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="e.g. 123 Main St..." style={{ width: '100%', padding: '12px', background: 'var(--surface-bg)', border: '1px solid var(--surface-border)', borderRadius: '8px', color: 'white' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Contact No.</label>
                <input type="tel" required value={contactNo} onChange={(e) => setContactNo(e.target.value)} placeholder="e.g. +1 234 567 8900" style={{ width: '100%', padding: '12px', background: 'var(--surface-bg)', border: '1px solid var(--surface-border)', borderRadius: '8px', color: 'white' }} />
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: '8px', padding: '12px', borderRadius: '8px', fontWeight: 'bold' }}>Save Profile</button>
            </form>
          </div>
        </div>
      )}

      {/* Decorative Background Blobs */}
      <div className="blob-bg" style={{ top: '-100px', left: '-100px', background: 'var(--primary)', opacity: 0.15 }} />
      <div className="blob-bg" style={{ bottom: '-100px', right: '-100px', background: 'var(--secondary)', animationDelay: '-3.5s', opacity: 0.1 }} />

      {/* Background Particles specific to Dashboard space */}
      <div className="particles-bg" style={{ opacity: 0.5 }}>
        {particles.map((p: any, i) => p ? (
          <div key={i} className="particle" style={{
            left: `${p.left}%`,
            width: `${p.width}px`,
            height: `${p.width}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`
          }} />
        ) : null)}
      </div>

      <section style={{ position: 'relative', zIndex: 1 }} className="animate-slide-up">
        <h2 style={{ fontSize: '1.8rem', letterSpacing: '-0.02em' }} className="text-gradient-primary">Patient Portal</h2>
        <p style={{ color: 'var(--text-muted)' }}>Welcome back, {user?.name}</p>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', position: 'relative', zIndex: 1 }}>
        
        {/* Left Column: Actions Hub & Emergency */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Emergency Contacts Widget */}
          <section className="glass animate-slide-up glass-hover shimmer" style={{ padding: '24px', transition: 'all 0.3s', borderLeft: '4px solid var(--accent)', animationDelay: '0.1s' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)' }}>
              <PhoneCall size={20} /> Emergency Contacts & Rapid Response
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
              Immediate assistance for critical situations. Available 24/7.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ padding: '16px', background: 'rgba(255, 51, 102, 0.1)', border: '1px solid rgba(255, 51, 102, 0.2)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <ShieldPlus size={24} color="var(--accent)" style={{ marginBottom: '8px' }} />
                <div style={{ fontWeight: '600', color: 'white', marginBottom: '4px' }}>Ambulance</div>
                <a href="tel:102" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)', textDecoration: 'none' }}>102</a>
              </div>
              <div style={{ padding: '16px', background: 'rgba(0, 114, 255, 0.1)', border: '1px solid rgba(0, 114, 255, 0.2)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <Activity size={24} color="var(--primary)" style={{ marginBottom: '8px' }} />
                <div style={{ fontWeight: '600', color: 'white', marginBottom: '4px' }}>Helpline</div>
                <a href="tel:104" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', textDecoration: 'none' }}>104</a>
              </div>
            </div>
            <button className="btn-primary pulse-primary" style={{ width: '100%', marginTop: '16px', padding: '10px', borderRadius: '8px', background: 'rgba(255,51,102,0.9)', color: 'white' }}>
              Trigger SOS Alert
            </button>
          </section>

          {/* Request Assistance */}
          <section className="glass animate-slide-up glass-hover" style={{ padding: '24px', transition: 'all 0.3s', animationDelay: '0.2s' }}>
           <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertTriangle size={20} color="var(--accent)" /> Request Assistance
           </h3>
           <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="floating-group">
              <textarea
                placeholder=" "
                id="symptomArea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={4}
                style={{
                  width: '100%', padding: '16px', paddingTop: '24px', borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: 'white', resize: 'none', transition: 'all 0.3s'
                }}
                className="floating-input"
              />
              <label htmlFor="symptomArea" className="floating-label">Describe symptoms or need...</label>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <button 
                type="button" 
                onClick={handleGetLocation}
                style={{
                  padding: '8px 12px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px',
                  cursor: 'pointer'
                }}
                className="hover:border-primary transition-all"
              >
                <MapPin size={16} color={location ? 'var(--primary)' : 'currentColor'} /> 
                {locating ? 'Locating...' : location ? 'Location Attached' : 'Attach GPS Location'}
              </button>
              
              <button type="submit" className="btn-primary" style={{ padding: '8px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Send size={16} /> Submit
              </button>
            </div>
           </form>
          </section>
        </div>

        {/* Global Chat / Doctor Selection UI */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <section className="glass animate-slide-up glass-hover" style={{ padding: '24px', animationDelay: '0.3s', transition: 'all 0.3s' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
               <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Available Specialists</h3>
               <span style={{ fontSize: '0.8rem', background: 'rgba(0,114,255,0.2)', color: 'var(--primary)', padding: '2px 8px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                 <Circle size={8} fill="var(--primary)" color="var(--primary)" /> {availableWorkers.length} Online
               </span>
             </div>
             
             {availableWorkers.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)' }}>
                  No specialists are currently online.
                </div>
             ) : (
                <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
                  {availableWorkers.map((worker: any) => (
                    <div key={worker.id} style={{
                      minWidth: '140px', padding: '16px', borderRadius: '16px',
                      background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.2)', transition: 'transform 0.2s', cursor: 'grab'
                    }} className="hover:bg-white/5">
                      <div style={{ position: 'relative' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--secondary), var(--primary))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <UserPlus size={24} color="white" />
                        </div>
                        <Circle size={12} fill="#00ff00" color="#00ff00" style={{ position: 'absolute', bottom: 0, right: 0, border: '2px solid #000', borderRadius: '50%' }} />
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '0.85rem', fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100px' }}>Dr. {worker.name}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Remote Unit</div>
                      </div>
                      <button 
                        onClick={() => openChat(worker.id)} 
                        className="btn-primary" 
                        style={{ width: '100%', padding: '6px', borderRadius: '8px', fontSize: '0.75rem', marginTop: '4px' }}
                      >
                        Consult
                      </button>
                    </div>
                  ))}
                </div>
             )}
             
             <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '16px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px' }}>
               Specialists can generate secure video consultation links via the chat interface.
             </p>
          </section>

          <section className="glass animate-slide-up glass-hover" style={{ padding: '24px', animationDelay: '0.4s', flex: 1, transition: 'all 0.3s' }}>
             <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>My Requests</h3>
             {myProblems.length === 0 ? (
               <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', marginTop: '20px' }}>No requests submitted yet.</div>
             ) : (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '250px', overflowY: 'auto' }}>
                  {myProblems.slice().reverse().map(p => (
                    <div key={p.id} style={{ 
                      padding: '12px', borderRadius: '8px', 
                      background: 'rgba(255,255,255,0.03)', borderLeft: `3px solid ${p.status === 'resolved' ? 'var(--primary)' : 'var(--accent)'}`
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(p.timestamp).toLocaleDateString()}</span>
                        <span style={{ fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px', background: p.status === 'resolved' ? 'rgba(0,114,255,0.2)' : 'rgba(255,51,102,0.2)', color: p.status === 'resolved' ? 'var(--primary)' : 'var(--accent)' }}>
                          {p.status.toUpperCase()}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.9rem', margin: 0 }}>{p.description}</p>
                    </div>
                  ))}
                </div>
              )}
           </section>
           
           <section className="glass animate-slide-up glass-hover" style={{ padding: '24px', animationDelay: '0.5s', flex: 1, transition: 'all 0.3s' }}>
             <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
               <Heart size={20} color="var(--secondary)" /> Health Engagement
             </h3>
             <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>Overview of your recent medical interactions and statuses.</p>
             <div style={{ height: '200px', width: '100%' }}>
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                  <Pie
                    data={healthStatsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {healthStatsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ background: 'var(--glass-bg)', border: '1px solid var(--surface-border)', borderRadius: '8px', color: 'white' }}
                    itemStyle={{ color: 'var(--foreground)' }}
                  />
                  <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '0.8rem', color: 'var(--text-muted)' }} />
                 </PieChart>
               </ResponsiveContainer>
             </div>
           </section>

        </div>
      </div>
    </div>
  );
}
