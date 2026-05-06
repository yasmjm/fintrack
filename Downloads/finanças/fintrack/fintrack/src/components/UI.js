import React from 'react';

export const fmt = (n) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(n);

export function Card({ children, style, className }) {
  return (
    <div style={{
      background: 'var(--bg2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '1.5rem',
      ...style
    }} className={className}>
      {children}
    </div>
  );
}

export function Badge({ children, color = 'var(--accent)' }) {
  return (
    <span style={{
      background: color + '22',
      color,
      fontSize: '0.7rem',
      fontWeight: 600,
      padding: '2px 8px',
      borderRadius: 99,
      letterSpacing: '0.04em',
      textTransform: 'uppercase'
    }}>
      {children}
    </span>
  );
}

export function Btn({ children, onClick, variant = 'primary', size = 'md', style, disabled }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
    borderRadius: 'var(--radius-sm)', fontWeight: 500, transition: 'all 0.15s',
    cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1,
    fontSize: size === 'sm' ? '0.8rem' : '0.9rem',
    padding: size === 'sm' ? '0.35rem 0.8rem' : '0.6rem 1.2rem',
  };
  const variants = {
    primary: { background: 'var(--accent)', color: '#fff' },
    ghost: { background: 'transparent', color: 'var(--text2)', border: '1px solid var(--border)' },
    danger: { background: 'var(--red-dim)', color: 'var(--red)', border: '1px solid var(--red)33' },
    green: { background: 'var(--green-dim)', color: 'var(--green)', border: '1px solid var(--green)33' },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...base, ...variants[variant], ...style }}>
      {children}
    </button>
  );
}

export function Input({ label, ...props }) {
  const inputStyle = {
    width: '100%', background: 'var(--bg3)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)', color: 'var(--text)', padding: '0.6rem 0.9rem',
    fontSize: '0.9rem', transition: 'border-color 0.15s',
  };
  return (
    <div>
      {label && <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text2)', marginBottom: '0.4rem', fontWeight: 500 }}>{label}</label>}
      <input style={inputStyle} {...props} onFocus={e => e.target.style.borderColor = 'var(--accent)'}
        onBlur={e => e.target.style.borderColor = 'var(--border)'} />
    </div>
  );
}

export function Select({ label, children, ...props }) {
  return (
    <div>
      {label && <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text2)', marginBottom: '0.4rem', fontWeight: 500 }}>{label}</label>}
      <select style={{
        width: '100%', background: 'var(--bg3)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius-sm)', color: 'var(--text)', padding: '0.6rem 0.9rem',
        fontSize: '0.9rem',
      }} {...props}>
        {children}
      </select>
    </div>
  );
}

export function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem'
    }} onClick={onClose}>
      <div style={{
        background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
        padding: '1.75rem', width: '100%', maxWidth: 480, maxHeight: '90vh', overflowY: 'auto'
      }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.2rem' }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'none', color: 'var(--text2)', fontSize: '1.4rem', lineHeight: 1 }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ProgressBar({ value, color = 'var(--accent)', height = 6 }) {
  const clamped = Math.min(100, Math.max(0, value));
  const barColor = value >= 100 ? 'var(--red)' : value >= 80 ? 'var(--amber)' : color;
  return (
    <div style={{ background: 'var(--bg3)', borderRadius: 99, height, overflow: 'hidden' }}>
      <div style={{
        height: '100%', width: `${clamped}%`, background: barColor,
        borderRadius: 99, transition: 'width 0.6s ease'
      }} />
    </div>
  );
}
