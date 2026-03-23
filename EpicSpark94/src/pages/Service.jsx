import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ChevronRight, AlertTriangle, HelpCircle, Coins } from 'lucide-react';
import { SiBinance, SiPaypal, SiPayoneer } from 'react-icons/si';

const PAYMENT_METHODS = [
  { name: 'Binance', icon: SiBinance, color: '#F0B90B' },
  { name: 'PayPal', icon: SiPaypal, color: '#0079C1' },
  { name: 'Payoneer', icon: SiPayoneer, color: '#FF4800' }
];

export default function Service() {
  const { balance, updateBalance, unlockGamesPage, hasWonServiceGame } = useContext(AuthContext);
  const navigate = useNavigate();

  const [paymentStep, setPaymentStep] = useState(!hasWonServiceGame ? 'PAYMENT' : 'DONE'); // PAYMENT, PLAYING, RESULT, DONE
  const [selectedGateway, setSelectedGateway] = useState('');
  
  // Game state: Shell Game
  const [coinPos, setCoinPos] = useState(0);
  const [attemptsLeft, setAttemptsLeft] = useState(2);
  const [gameResult, setGameResult] = useState(null); // 'win', 'lose'
  const [revealedCups, setRevealedCups] = useState([]);

  const handlePayment = () => {
    if (!selectedGateway) return alert('Select a payment method first!');
    if (balance < 5) return alert('Insufficient balance. You need $5.');
    
    updateBalance(-5); // Deduct $5 entry fee
    setPaymentStep('PLAYING');
    startGame();
  };

  const startGame = () => {
    setCoinPos(Math.floor(Math.random() * 3));
    setAttemptsLeft(2);
    setRevealedCups([]);
    setGameResult(null);
  };

  const handleCupClick = (index) => {
    if (revealedCups.includes(index) || paymentStep !== 'PLAYING') return;
    
    const newRevealed = [...revealedCups, index];
    setRevealedCups(newRevealed);
    
    if (index === coinPos) {
      setTimeout(() => {
        setGameResult('win');
        setPaymentStep('RESULT');
      }, 1000);
    } else {
      const newAttempts = attemptsLeft - 1;
      setAttemptsLeft(newAttempts);
      if (newAttempts <= 0) {
        // Reveal the coin location when lost
        setTimeout(() => {
          setRevealedCups([0, 1, 2]); // Reveal all
          setTimeout(() => {
            setGameResult('lose');
            setPaymentStep('RESULT');
          }, 1000);
        }, 500);
      }
    }
  };

  const claimVictory = () => {
    unlockGamesPage();
    navigate('/games');
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '40px auto 0' }}>
      
      {paymentStep === 'DONE' && (
        <div className="glass-card" style={{ padding: '48px', textAlign: 'center' }}>
          <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '24px' }}>You are Already Qualified!</h2>
          <p style={{ marginBottom: '32px', color: 'var(--text-secondary)' }}>You have proven your skills. Enter the Games area now.</p>
          <button className="btn-primary" onClick={() => navigate('/games')} style={{ fontSize: '1.2rem', padding: '16px 32px' }}>
            Go To Games
          </button>
        </div>
      )}

      {paymentStep === 'PAYMENT' && (
        <div className="glass-card" style={{ padding: '48px' }}>
          <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '16px', textAlign: 'center' }}>
            Gateway Challenge
          </h1>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '40px' }}>
            Pay a $5 entry fee and play the Easy Shell Game. Find the hidden coin to unlock the Games Dashboard. You have 2 tries!
          </p>

          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '24px', borderRadius: '12px', marginBottom: '32px' }}>
            <h3 style={{ marginBottom: '16px' }}>Select Payment Method</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              {PAYMENT_METHODS.map(m => (
                <button 
                  key={m.name}
                  onClick={() => setSelectedGateway(m.name)}
                  style={{ 
                    padding: '16px', 
                    background: selectedGateway === m.name ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                    border: `1px solid ${selectedGateway === m.name ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                    borderRadius: '8px',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    fontWeight: selectedGateway === m.name ? 'bold' : 'normal',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <m.icon size={32} color={selectedGateway === m.name ? m.color : 'var(--text-secondary)'} style={{ transition: 'color 0.2s' }} />
                  {m.name}
                </button>
              ))}
            </div>
            {selectedGateway && <p style={{ marginTop: '16px', color: 'var(--success)' }}>Selected: {selectedGateway}</p>}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button className="btn-primary" onClick={handlePayment} disabled={!selectedGateway || balance < 5} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem' }}>
              Pay $5 & Start Challenge <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}

      {paymentStep === 'PLAYING' && (
        <div className="glass-card" style={{ padding: '48px', textAlign: 'center' }}>
          <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '16px' }}>Find the Hidden Coin</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '40px', fontSize: '1.2rem' }}>
            You have <strong style={{ color: 'white' }}>{attemptsLeft}</strong> {attemptsLeft === 1 ? 'try' : 'tries'} remaining. Select a box!
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px' }}>
            {[0, 1, 2].map((index) => {
              const isRevealed = revealedCups.includes(index);
              const hasCoin = index === coinPos;
              
              return (
                <button
                  key={index}
                  onClick={() => handleCupClick(index)}
                  disabled={isRevealed}
                  style={{
                    width: '120px',
                    height: '160px',
                    background: isRevealed 
                      ? (hasCoin ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)') 
                      : 'var(--gradient-primary)',
                    border: `2px solid ${isRevealed ? (hasCoin ? 'var(--success)' : 'var(--danger)') : 'var(--glass-border)'}`,
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: isRevealed ? 'default' : 'pointer',
                    transition: 'all 0.3s',
                    transform: isRevealed ? 'scale(0.95)' : 'scale(1)',
                    boxShadow: !isRevealed ? '0 8px 20px rgba(99, 102, 241, 0.3)' : 'none'
                  }}
                >
                  {isRevealed ? (
                    hasCoin ? <Coins size={64} color="var(--success)" /> : <AlertTriangle size={64} color="var(--danger)" style={{opacity: 0.5}} />
                  ) : (
                    <HelpCircle size={48} color="white" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {paymentStep === 'RESULT' && (
        <div className="glass-card" style={{ padding: '48px', textAlign: 'center' }}>
          {gameResult === 'win' ? (
            <>
              <Coins size={64} style={{ color: 'var(--success)', margin: '0 auto 24px' }} />
              <h2 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '16px' }}>Victory!</h2>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '32px' }}>
                You found the hidden coin and unlocked the exclusive Games Dashboard.
              </p>
              <button className="btn-primary" onClick={claimVictory} style={{ fontSize: '1.2rem', padding: '16px 32px' }}>
                Enter Games Dashboard
              </button>
            </>
          ) : (
            <>
              <AlertTriangle size={64} style={{ color: 'var(--danger)', margin: '0 auto 24px' }} />
              <h2 style={{ fontSize: '2.5rem', marginBottom: '16px', color: 'var(--danger)' }}>Challenge Failed</h2>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '32px' }}>
                You didn't find the coin. Your $5 fee has been forfeited. Better luck next time!
              </p>
              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                <button className="btn-primary" onClick={() => setPaymentStep('PAYMENT')}>Try Again ($5)</button>
                <button className="btn-secondary" onClick={() => navigate('/')}>Return Home</button>
              </div>
            </>
          )}
        </div>
      )}

    </div>
  );
}
