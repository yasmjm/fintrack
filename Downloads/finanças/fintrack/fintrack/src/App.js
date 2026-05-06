import React, { useState } from 'react';
import { BarChart3, Wallet, TrendingUp, Target, Settings as SettingsIcon} from 'lucide-react';
import { useFinance } from './hooks/useFinance';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';
import Goals from './pages/Goals';
import Settings from './pages/Settings';
import './index.css';

export default function App() {
  const finance = useFinance();
  const [currentPage, setCurrentPage] = useState('dashboard');

  const pages = {
    dashboard: { label: 'Dashboard', icon: <BarChart3 size={18} />, component: <Dashboard finance={finance} /> },
    transactions: { label: 'Transações', icon: <Wallet size={18} />, component: <Transactions finance={finance} /> },
    budgets: { label: 'Limites', icon: <TrendingUp size={18} />, component: <Budgets finance={finance} /> },
    goals: { label: 'Planejamento', icon: <Target size={18} />, component: <Goals finance={finance} /> },
    settings: { label: 'Configurações', icon: <SettingsIcon size={18} />, component: <Settings finance={finance} /> },
  };

  const getBalance = () => {
    const now = new Date();
    const stats = finance.getMonthStats(now.getFullYear(), now.getMonth());
    return stats.balance;
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <div style={{
        width: 220, background: 'var(--bg2)', borderRight: '1px solid var(--border)',
        padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '1.5rem',
        position: 'fixed', height: '100vh', overflowY: 'auto', zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1.1rem', color: '#fff' }}>
            F
          </div>
          <div style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.1rem', fontWeight: 400 }}>FinTrack</div>
        </div>

        {/* Current Balance Card */}
        <div style={{
          background: 'linear-gradient(135deg, var(--accent)44 0%, var(--accent)22 100%)',
          border: '1px solid var(--accent)66',
          borderRadius: 'var(--radius)',
          padding: '1rem',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text2)', marginBottom: '0.4rem', textTransform: 'uppercase', fontWeight: 600 }}>Saldo Atual</div>
          <div style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: '1.4rem',
            fontWeight: 400,
            color: getBalance() >= 0 ? 'var(--green)' : 'var(--red)'
          }}>
            {getBalance() >= 0 ? '+' : ''}{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(getBalance())}
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {Object.entries(pages).map(([key, page]) => (
            <button key={key} onClick={() => setCurrentPage(key)} style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)',
              background: currentPage === key ? 'var(--accent)' : 'transparent',
              color: currentPage === key ? '#fff' : 'var(--text2)',
              fontWeight: currentPage === key ? 500 : 400,
              fontSize: '0.9rem',
              cursor: 'pointer',
              transition: 'all 0.15s',
              border: 'none',
              fontFamily: 'DM Sans, sans-serif',
            }}
              onMouseEnter={e => {
                if (currentPage !== key) {
                  e.target.style.background = 'var(--bg3)';
                  e.target.style.color = 'var(--text)';
                }
              }}
              onMouseLeave={e => {
                if (currentPage !== key) {
                  e.target.style.background = 'transparent';
                  e.target.style.color = 'var(--text2)';
                }
              }}>
              {page.icon}
              <span>{page.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text3)', textAlign: 'center', lineHeight: 1.5 }}>FinTrack v1.0</p>
          <p style={{ fontSize: '0.7rem', color: 'var(--text3)', textAlign: 'center', marginTop: '0.5rem' }}>Seu controle financeiro pessoal</p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top bar */}
        <div style={{
          background: 'var(--bg2)', borderBottom: '1px solid var(--border)',
          padding: '1rem 2rem', position: 'sticky', top: 0, zIndex: 50,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text2)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.2rem' }}>
              {currentPage.toUpperCase()}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'var(--accent-dim)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '1rem', color: 'var(--accent)'
            }}>
              👤
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
          {pages[currentPage].component}
        </div>
      </div>
    </div>
  );
}
