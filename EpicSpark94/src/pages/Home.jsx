import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Trophy, Rocket, Shield } from 'lucide-react';

export default function Home() {
  const { user, hasWonServiceGame } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in" style={{ paddingTop: '40px' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '24px', lineHeight: '1.2' }}>
          Welcome to <span className="text-gradient">EpicSpark94</span>
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 40px' }}>
          The ultimate platform where your gaming skills can earn you real rewards. Challenge yourself and win big!
        </p>
        
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          {!hasWonServiceGame ? (
            <button className="btn-primary" onClick={() => navigate('/service')} style={{ fontSize: '1.1rem', padding: '16px 32px' }}>
              Qualify Now
            </button>
          ) : (
            <button className="btn-primary" onClick={() => navigate('/games')} style={{ fontSize: '1.1rem', padding: '16px 32px' }}>
              Play Games
            </button>
          )}
          <button className="btn-secondary" onClick={() => navigate('/about')} style={{ fontSize: '1.1rem', padding: '16px 32px' }}>
            Learn More
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        {[
          {
            icon: <Trophy size={40} className="text-gradient" />,
            title: 'Skill Based Rewards',
            desc: 'Get paid a premium commission directly to your balance when you win games on our platform.'
          },
          {
            icon: <Rocket size={40} className="text-gradient" />,
            title: 'Easy Gateway Challenge',
            desc: 'Prove your worth in the Service area gateway to unlock access to our premium games dashboard.'
          },
          {
            icon: <Shield size={40} className="text-gradient" />,
            title: 'Secure Payments',
            desc: 'Fund your account and withdraw safely using Binance, PayPal, or Payoneer integrated endpoints.'
          }
        ].map((feature, idx) => (
          <div key={idx} className="glass-card" style={{ padding: '32px', textAlign: 'center' }}>
            <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'center' }}>
              {feature.icon}
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>{feature.title}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
