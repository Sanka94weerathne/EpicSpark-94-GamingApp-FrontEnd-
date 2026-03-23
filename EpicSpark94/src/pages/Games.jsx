import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Coins, Dice5, History } from 'lucide-react';

export default function Games() {
  const { balance, updateBalance } = useContext(AuthContext);
  const [bet, setBet] = useState(10);
  const [playingGame, setPlayingGame] = useState(null); // 'coin'
  const [coinSide, setCoinSide] = useState('heads');
  const [resultMsg, setResultMsg] = useState(null);
  const [isFlipping, setIsFlipping] = useState(false);

  // History tracking (in-memory for this session)
  const [history, setHistory] = useState([]);

  const handleBetChange = (e) => {
    setBet(Number(e.target.value));
  };

  const playCoinFlip = () => {
    if (bet <= 0) return alert('Bet must be greater than 0');
    if (balance < bet) return alert('Insufficient balance');

    // Deduct bet initially
    updateBalance(-bet);
    setIsFlipping(true);
    setResultMsg(null);

    setTimeout(() => {
      setIsFlipping(false);
      const outcome = Math.random() < 0.5 ? 'heads' : 'tails';
      const isWin = outcome === coinSide;
      
      let payout = 0;
      let text = '';
      
      if (isWin) {
        // Commission = Payed money*(1 + 0.25) -> return Bet + Bet*1.25 Total
        // Wait, user already paid Bet. Profit is Bet*1.25. So total back to balance: Bet + Bet*1.25.
        payout = bet + bet * 1.25;
        updateBalance(payout);
        text = `You Won! Coin landed on ${outcome}. Profit: $${(bet*1.25).toFixed(2)}`;
      } else {
        // If user lost game deduct 25% from payed money -> User keeps 75% of payed money, effectively losing 25%.
        // They paid Bet. So we give back Bet * 0.75. Net loss: Bet * 0.25.
        payout = bet * 0.75;
        updateBalance(payout);
        text = `You Lost! Coin landed on ${outcome}. Returned: $${payout.toFixed(2)}`;
      }
      
      setResultMsg({ win: isWin, text });
      setHistory(prev => [{ id: Date.now(), game: 'Coin Flip', bet, result: isWin ? 'WIN' : 'LOSS', payout }, ...prev].slice(0, 10));
      
    }, 1500);
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '40px' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px', marginTop: '40px' }}>
        <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Games Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Place your wagers and earn premium commissions.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '40px', alignItems: 'start' }}>
        
        {/* Games Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          <div className="glass-card" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Coins size={32} className="text-gradient" />
                <h2 style={{ fontSize: '1.8rem' }}>Coin Flip</h2>
              </div>
              <span className="balance-badge" style={{ fontSize: '1rem' }}>Profit x1.25 | Risk x0.25</span>
            </div>
            
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Predict the side of the coin. Win a massive 25% real profit on your bet, or lose only 25% of your bet if you fail!
            </p>
            
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)' }}>Wager Amount ($)</label>
                <input 
                  type="number" 
                  min="1" 
                  max={balance} 
                  value={bet} 
                  onChange={handleBetChange} 
                />
              </div>
              
              <div style={{ display: 'flex', gap: '16px', flex: 1, minWidth: '200px' }}>
                <button 
                  onClick={() => setCoinSide('heads')} 
                  style={{ 
                    flex: 1, 
                    padding: '12px', 
                    background: coinSide === 'heads' ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                    border: `1px solid ${coinSide === 'heads' ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                    color: 'white', borderRadius: '8px', cursor: 'pointer' 
                  }}>
                  Heads
                </button>
                <button 
                  onClick={() => setCoinSide('tails')} 
                  style={{ 
                    flex: 1, 
                    padding: '12px', 
                    background: coinSide === 'tails' ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                    border: `1px solid ${coinSide === 'tails' ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                    color: 'white', borderRadius: '8px', cursor: 'pointer' 
                  }}>
                  Tails
                </button>
              </div>
              
              <button 
                className="btn-primary" 
                onClick={playCoinFlip} 
                disabled={isFlipping || bet <= 0 || bet > balance}
                style={{ width: '150px' }}
              >
                {isFlipping ? 'Flipping...' : 'Play'}
              </button>
            </div>

            {resultMsg && (
              <div style={{ 
                marginTop: '24px', 
                padding: '16px', 
                borderRadius: '8px', 
                background: resultMsg.win ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                border: `1px solid ${resultMsg.win ? 'var(--success)' : 'var(--danger)'}`,
                color: resultMsg.win ? 'var(--success)' : 'var(--danger)',
                fontWeight: '600',
                textAlign: 'center'
              }}>
                {resultMsg.text}
              </div>
            )}
          </div>

          <div className="glass-card" style={{ padding: '32px', opacity: 0.6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <Dice5 size={32} />
              <h2 style={{ fontSize: '1.8rem' }}>Dice Roll</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Coming soon...</p>
            <button className="btn-secondary" disabled>Locked</button>
          </div>

        </div>

        {/* Sidebar / History */}
        <div className="glass-card" style={{ padding: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <History className="text-gradient" />
            <h3 style={{ fontSize: '1.5rem' }}>Session History</h3>
          </div>
          
          {history.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '24px 0' }}>No games played yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {history.map(item => (
                <div key={item.id} style={{ 
                  padding: '12px', 
                  borderRadius: '8px', 
                  background: 'rgba(255,255,255,0.02)',
                  borderLeft: `4px solid ${item.result === 'WIN' ? 'var(--success)' : 'var(--danger)'}`,
                  fontSize: '0.9rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontWeight: '600' }}>{item.game}</span>
                    <span style={{ color: item.result === 'WIN' ? 'var(--success)' : 'var(--danger)' }}>{item.result}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Bet: ${item.bet.toFixed(2)}</span>
                    <span>Payout: ${item.payout.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
