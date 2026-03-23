import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ArrowDownToLine, Wallet } from 'lucide-react';
import { SiBinance, SiPaypal, SiPayoneer } from 'react-icons/si';

const PAYMENT_METHODS = [
  { name: 'Binance', icon: SiBinance, color: '#F0B90B' },
  { name: 'PayPal', icon: SiPaypal, color: '#0079C1' },
  { name: 'Payoneer', icon: SiPayoneer, color: '#FF4800' }
];

export default function Withdraw() {
  const { balance, updateBalance } = useContext(AuthContext);
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('');
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }

  const handleWithdraw = (e) => {
    e.preventDefault();
    const withdrawAmount = parseFloat(amount);
    
    if (!method) {
      setStatus({ type: 'error', message: 'Please select a withdrawal method.' });
      return;
    }
    
    if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
      setStatus({ type: 'error', message: 'Please enter a valid amount greater than 0.' });
      return;
    }

    if (withdrawAmount > balance) {
      setStatus({ type: 'error', message: 'Insufficient balance for this withdrawal.' });
      return;
    }

    // Mock successful withdrawal
    updateBalance(-withdrawAmount);
    setStatus({ 
      type: 'success', 
      message: `Successfully withdrew $${withdrawAmount.toFixed(2)} to your ${method} account. Processing takes 1-3 hours.` 
    });
    setAmount('');
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '40px auto 0' }}>
      <div className="glass-card" style={{ padding: '48px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
            <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '16px', borderRadius: '50%' }}>
              <ArrowDownToLine size={48} className="text-gradient" />
            </div>
          </div>
          <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Withdraw Funds</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Cash out your winnings directly to your preferred account.</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', marginBottom: '32px', border: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Wallet size={24} style={{ color: 'var(--success)' }} />
            <span style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Available Balance</span>
          </div>
          <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>${balance.toFixed(2)}</span>
        </div>

        <form onSubmit={handleWithdraw} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '500' }}>Select Withdrawal Method</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              {PAYMENT_METHODS.map(m => (
                <button 
                  type="button"
                  key={m.name}
                  onClick={() => setMethod(m.name)}
                  style={{ 
                    padding: '16px', 
                    background: method === m.name ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                    border: `1px solid ${method === m.name ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                    borderRadius: '8px',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    fontWeight: method === m.name ? 'bold' : 'normal',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <m.icon size={32} color={method === m.name ? m.color : 'var(--text-secondary)'} style={{ transition: 'color 0.2s' }} />
                  {m.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '500' }}>Amount to Withdraw ($)</label>
            <input 
              type="number" 
              min="1"
              max={balance}
              step="0.01"
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              placeholder="0.00"
              style={{ fontSize: '1.5rem', padding: '16px' }}
            />
          </div>

          {status && (
            <div style={{ 
              padding: '16px', 
              borderRadius: '8px', 
              background: status.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              border: `1px solid ${status.type === 'success' ? 'var(--success)' : 'var(--danger)'}`,
              color: status.type === 'success' ? 'var(--success)' : 'var(--danger)',
              fontWeight: '500',
              lineHeight: '1.5'
            }}>
              {status.message}
            </div>
          )}

          <button type="submit" className="btn-primary" style={{ fontSize: '1.2rem', padding: '16px' }} disabled={balance <= 0}>
            Submit Withdrawal
          </button>
        </form>
      </div>
    </div>
  );
}
