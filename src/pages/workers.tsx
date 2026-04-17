import React from 'react';
import Layout from '@/components/Layout';
import { User, MapPin, CheckCircle, Clock, ShieldCheck, Activity, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const WORKERS = [
  { id: 1, name: 'Dr. Sarah Chen', role: 'Physician', location: 'Rural Zone A', status: 'Available', skills: ['Emergency', 'Surgery'] },
  { id: 2, name: 'James Wilson', role: 'Nurse Practitioner', location: 'Zone Beta', status: 'Busy', skills: ['Maternal Care', 'Vaccination'] },
  { id: 3, name: 'Anita Roy', role: 'Paramedic', location: 'Zone Gamma', status: 'On Route', skills: ['First Aid', 'Trauma'] },
];

const workerDistribution = [
  { name: 'Zone A', workers: 12 },
  { name: 'Zone Beta', workers: 8 },
  { name: 'Zone Gamma', workers: 15 },
  { name: 'Urban Center', workers: 5 },
];

const specialistBreakdown = [
  { name: 'Physicians', value: 30 },
  { name: 'Nurses', value: 45 },
  { name: 'Paramedics', value: 25 }
];
const PIE_COLORS = ['#0088FE', '#00C49F', '#FFBB28'];


const WorkersPage = () => {
  return (
    <Layout title="Worker Management | HealthGap AI">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <section style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '8px' }} className="text-gradient-primary">Health Workers</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Manage and monitor deployable medical personnel.</p>
          </div>
        </section>

        {/* Analytics Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
          <BarChart3 size={24} color="var(--primary)" />
          <h2 style={{ fontSize: '1.4rem' }}>Workforce Analytics</h2>
        </div>

        <section className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          <div className="glass" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '16px', color: 'var(--text-muted)' }}>Worker Distribution by Zone</h3>
            <div style={{ height: '220px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={workerDistribution} margin={{ top: 0, right: 0, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                  <RechartsTooltip cursor={{fill: 'var(--surface-hover)'}} contentStyle={{ background: 'var(--glass-bg)', border: '1px solid var(--surface-border)', borderRadius: '8px' }} />
                  <Bar dataKey="workers" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '16px', color: 'var(--text-muted)' }}>Specialist Breakdown</h3>
            <div style={{ height: '220px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={specialistBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {specialistBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ background: 'var(--glass-bg)', border: '1px solid var(--surface-border)', borderRadius: '8px', color: 'var(--foreground)' }}
                    itemStyle={{ color: 'var(--primary)' }}
                  />
                  <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px', color: 'var(--text-muted)' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Worker List */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {WORKERS.map((worker) => (
            <div key={worker.id} className="glass glass-hover" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <div style={{ 
                    width: '50px', 
                    height: '50px', 
                    borderRadius: '12px', 
                    background: 'var(--surface-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)'
                  }}>
                    <User size={28} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{worker.name}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--primary)' }}>{worker.role}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      <MapPin size={12} /> {worker.location}
                    </div>
                  </div>
                </div>
                <div style={{ 
                  fontSize: '0.7rem', 
                  padding: '4px 8px', 
                  borderRadius: '20px', 
                  background: worker.status === 'Available' ? 'rgba(0,255,100,0.1)' : 'rgba(255,100,0,0.1)',
                  color: worker.status === 'Available' ? '#00ff64' : '#ff6400',
                  fontWeight: '600'
                }}>
                  {worker.status}
                </div>
              </div>

              <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {worker.skills.map((skill) => (
                  <span key={skill} style={{ 
                    fontSize: '0.7rem', 
                    background: 'rgba(255,255,255,0.05)', 
                    padding: '4px 10px', 
                    borderRadius: '4px',
                    border: '1px solid var(--surface-border)'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>

              <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <button className="btn-primary" style={{ fontSize: '0.8rem', padding: '10px' }}>Deploy to Gap</button>
                <button className="glass" style={{ border: '1px solid var(--surface-border)', fontSize: '0.8rem', padding: '10px' }}>View Profile</button>
              </div>
            </div>
          ))}
        </section>

        {/* Recruitment Card */}
        <section className="glass animate-fade-in" style={{ padding: '24px', background: 'linear-gradient(135deg, rgba(0, 209, 255, 0.05) 0%, rgba(255, 71, 126, 0.05) 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <ShieldCheck color="var(--primary)" />
            <h3 style={{ fontSize: '1.1rem' }}>Smart Matching AI</h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            Our AI automatically matches health workers based on their specialized skills and proximity to newly detected critical gaps.
          </p>
          <div style={{ marginTop: '16px', display: 'flex', gap: '20px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)' }}>24</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Workers Near High Risk</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--accent)' }}>02</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Direct Deployments</div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default WorkersPage;
