export default function About() {
  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '40px auto 0' }}>
      <div className="glass-card" style={{ padding: '48px' }}>
        <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '32px', textAlign: 'center' }}>
          About EpicSpark94
        </h1>
        
        <div style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '24px', lineHeight: '1.8' }}>
          <p>
            Welcome to <strong style={{color: 'var(--text-primary)'}}>EpicSpark94</strong>, your premier destination for skill-based gaming with real rewards. 
            We believe that competitive gamers deserve a platform where their talents are directly rewarded. 
          </p>
          
          <p>
            Our ecosystem is built around a rigorous qualification system. To access our main betting games, 
            users must prove their reflexes and determination in the <strong style={{color: 'var(--text-primary)'}}>Service Gateway</strong>. This isn't just 
            to filter out bots, but to ensure only the most dedicated players enter our high-stakes arena.
          </p>
          
          <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '16px', fontSize: '1.3rem' }}>The EpicSpark Rules</h3>
            <ul style={{ paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li>Pay a one-time entry fee of $5 via Binance, PayPal, or Payoneer to attempt the Service Game.</li>
              <li>Defeat the Service Game to unlock lifetime access to the Games Dashboard.</li>
              <li>Wager your balance on our games. Win, and enjoy a <strong style={{color: 'var(--success)'}}>25% profit commission</strong> on top of your stake!</li>
              <li>Lose, and <strong style={{color: 'var(--danger)'}}>25% of your locked stake</strong> is deducted from your balance.</li>
            </ul>
          </div>
          
          <p style={{ textAlign: 'center', marginTop: '16px', fontStyle: 'italic' }}>
            Join us today and let your gaming journey begin.
          </p>
        </div>
      </div>
    </div>
  );
}
