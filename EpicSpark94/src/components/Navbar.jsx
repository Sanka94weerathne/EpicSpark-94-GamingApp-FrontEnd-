import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Wallet, LogOut, Gamepad2, Sparkles, ArrowDownToLine } from 'lucide-react';

export default function Navbar() {
  const { user, balance, logout, hasWonServiceGame } = useContext(AuthContext);
  const location = useLocation();

  if (!user) return null; // Don't show navbar on login/register

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.5rem', fontWeight: 'bold' }}>
        <Sparkles size={28} className="text-gradient" />
        <span className="text-gradient">EpicSpark94</span>
      </div>
      
      <div className="nav-links">
        <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
        <Link to="/about" className={`nav-link ${isActive('/about')}`}>About</Link>
        <Link to="/service" className={`nav-link ${isActive('/service')}`}>Service</Link>
        {hasWonServiceGame && (
          <Link to="/games" className={`nav-link ${isActive('/games')}`} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-secondary)' }}>
            <Gamepad2 size={18} /> Games
          </Link>
        )}
        <Link to="/withdraw" className={`nav-link ${isActive('/withdraw')}`} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ArrowDownToLine size={18} /> Withdraw
        </Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div className="balance-badge" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Wallet size={16} />
          <span>${balance.toFixed(2)}</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ color: 'var(--text-secondary)' }}>Hello, {user.name}</span>
          <button 
            onClick={logout}
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--danger)', 
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
}
