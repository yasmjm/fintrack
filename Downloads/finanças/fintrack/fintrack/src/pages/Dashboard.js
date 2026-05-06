import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, fmt, ProgressBar } from '../components/UI';

const now = new Date();

export default function Dashboard({ finance }) {
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth());
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());

  const stats = finance.getMonthStats(selectedYear, selectedMonth);
  const chart6 = finance.getLast6MonthsData();
  const budgetStatus = finance.getBudgetStatus(selectedYear, selectedMonth);
  const txs = finance.getMonthTransactions(selectedYear, selectedMonth).slice(0, 6);

  const monthLabel = new Date(selectedYear, selectedMonth).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  const catById = {};
  finance.categories.forEach(c => { catById[c.id] = c; });

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, padding: '0.75rem 1rem', fontSize: '0.85rem' }}>
        {payload.map((p, i) => (
          <div key={i} style={{ color: p.color }}>{p.name}: {fmt(p.value)}</div>
        ))}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.2rem' }}>Dashboard</h2>
          <p style={{ color: 'var(--text2)', fontSize: '0.9rem', textTransform: 'capitalize' }}>{monthLabel}</p>
        </div>
        <select
          value={`${selectedYear}-${selectedMonth}`}
          onChange={e => {
            const [y, m] = e.target.value.split('-');
            setSelectedYear(+y); setSelectedMonth(+m);
          }}
          style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', padding: '0.5rem 1rem', fontSize: '0.85rem' }}
        >
          {Array.from({ length: 12 }, (_, i) => {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            return (
              <option key={i} value={`${d.getFullYear()}-${d.getMonth()}`}>
                {d.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
              </option>
            );
          })}
        </select>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <StatCard icon={<Wallet size={20} />} label="Saldo Total" value={fmt(finance.totalBalance)}
          color={finance.totalBalance >= 0 ? 'var(--green)' : 'var(--red)'} />
        <StatCard icon={<ArrowUpRight size={20} />} label="Entradas" value={fmt(stats.income)} color="var(--green)" />
        <StatCard icon={<ArrowDownRight size={20} />} label="Saídas" value={fmt(stats.expense)} color="var(--red)" />
        <StatCard icon={stats.balance >= 0 ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
          label="Resultado" value={fmt(stats.balance)} color={stats.balance >= 0 ? 'var(--green)' : 'var(--red)'} />
      </div>

      {/* Chart */}
      <Card>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Fluxo dos últimos 6 meses</h3>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={chart6} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d47e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22d47e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f04f5e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f04f5e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="label" tick={{ fill: '#8890a8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#8890a8', fontSize: 11 }} axisLine={false} tickLine={false}
              tickFormatter={v => `R$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="income" name="Entradas" stroke="#22d47e" strokeWidth={2} fill="url(#colorIncome)" />
            <Area type="monotone" dataKey="expense" name="Saídas" stroke="#f04f5e" strokeWidth={2} fill="url(#colorExpense)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {/* Budgets */}
        {budgetStatus.length > 0 && (
          <Card>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Limites de Gastos</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {budgetStatus.map(b => {
                const cat = catById[b.categoryId];
                return (
                  <div key={b.id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.85rem' }}>
                      <span>{cat?.icon} {cat?.name || b.categoryId}</span>
                      <span style={{ color: b.percent >= 100 ? 'var(--red)' : 'var(--text2)' }}>
                        {fmt(b.spent)} / {fmt(b.limit)}
                      </span>
                    </div>
                    <ProgressBar value={b.percent} color={cat?.color || 'var(--accent)'} />
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        {/* Recent transactions */}
        <Card>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Transações Recentes</h3>
          {txs.length === 0 ? (
            <p style={{ color: 'var(--text3)', fontSize: '0.9rem', textAlign: 'center', padding: '1rem 0' }}>Nenhuma transação este mês</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {txs.map(tx => {
                const cat = catById[tx.categoryId];
                return (
                  <div key={tx.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%', background: tx.type === 'income' ? 'var(--green-dim)' : 'var(--red-dim)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0
                    }}>
                      {cat?.icon || '💰'}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tx.description}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text3)' }}>{new Date(tx.date).toLocaleDateString('pt-BR')}</div>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: tx.type === 'income' ? 'var(--green)' : 'var(--red)', flexShrink: 0 }}>
                      {tx.type === 'income' ? '+' : '-'}{fmt(tx.amount)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <Card style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color }}>
        {icon}
        <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text2)' }}>{label}</span>
      </div>
      <div style={{ fontSize: '1.5rem', fontWeight: 600, color, fontFamily: 'DM Serif Display, serif' }}>{value}</div>
    </Card>
  );
}
