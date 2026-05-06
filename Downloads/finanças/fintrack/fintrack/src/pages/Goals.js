import React, { useState } from 'react';
import { Plus, Trash2, PlusCircle } from 'lucide-react';
import { Card, fmt, Btn, Modal, Input, ProgressBar } from '../components/UI';

export default function Goals({ finance }) {
  const [open, setOpen] = useState(false);
  const [depositGoalId, setDepositGoalId] = useState(null);
  const [depositAmount, setDepositAmount] = useState('');
  const [form, setForm] = useState({ name: '', targetAmount: '', deadline: '', notes: '', emoji: '🎯' });

  const emojis = ['🎯', '🏠', '🚗', '✈️', '💻', '📱', '🎓', '💍', '🏖️', '🎮', '👶', '🐾'];

  const submitGoal = () => {
    if (!form.name || !form.targetAmount) return;
    finance.addGoal({ ...form, targetAmount: parseFloat(form.targetAmount) });
    setForm({ name: '', targetAmount: '', deadline: '', notes: '', emoji: '🎯' });
    setOpen(false);
  };

  const submitDeposit = () => {
    if (!depositAmount) return;
    const goal = finance.goals.find(g => g.id === depositGoalId);
    if (!goal) return;
    finance.updateGoal(depositGoalId, { savedAmount: goal.savedAmount + parseFloat(depositAmount) });
    setDepositGoalId(null);
    setDepositAmount('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem' }}>Planejamento</h2>
          <p style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>Metas e objetivos financeiros</p>
        </div>
        <Btn onClick={() => setOpen(true)}><Plus size={16} /> Nova Meta</Btn>
      </div>

      {finance.goals.length === 0 ? (
        <Card style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌟</div>
          <h3 style={{ marginBottom: '0.5rem' }}>Nenhuma meta criada</h3>
          <p style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>Planeje suas compras e objetivos financeiros</p>
        </Card>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
          {finance.goals.map(g => {
            const pct = Math.min(100, (g.savedAmount / g.targetAmount) * 100);
            const remaining = g.targetAmount - g.savedAmount;
            const done = g.savedAmount >= g.targetAmount;
            const daysLeft = g.deadline ? Math.ceil((new Date(g.deadline) - new Date()) / 86400000) : null;
            const monthlyNeeded = daysLeft && remaining > 0 ? (remaining / (daysLeft / 30)).toFixed(2) : null;

            return (
              <Card key={g.id} style={{ position: 'relative', overflow: 'hidden' }}>
                {done && (
                  <div style={{
                    position: 'absolute', top: 0, right: 0, background: 'var(--green)', color: '#000',
                    fontSize: '0.7rem', fontWeight: 700, padding: '0.2rem 0.8rem', borderBottomLeftRadius: 8
                  }}>
                    ✓ CONCLUÍDA
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: 52, height: 52, borderRadius: 12, background: 'var(--accent-dim)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem'
                    }}>{g.emoji}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '1rem' }}>{g.name}</div>
                      {g.notes && <div style={{ fontSize: '0.78rem', color: 'var(--text3)', marginTop: 2 }}>{g.notes}</div>}
                    </div>
                  </div>
                  <button onClick={() => finance.deleteGoal(g.id)} style={{ background: 'none', color: 'var(--text3)', padding: '0.2rem', borderRadius: 4 }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text3)'}>
                    <Trash2 size={14} />
                  </button>
                </div>

                <div style={{ marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--text2)' }}>{fmt(g.savedAmount)} guardados</span>
                    <span style={{ fontWeight: 600 }}>{pct.toFixed(0)}%</span>
                  </div>
                  <ProgressBar value={pct} color={done ? 'var(--green)' : 'var(--accent)'} height={10} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text2)', marginBottom: '0.75rem' }}>
                  <span>Meta: <strong style={{ color: 'var(--text)' }}>{fmt(g.targetAmount)}</strong></span>
                  {!done && <span>Falta: <strong style={{ color: 'var(--amber)' }}>{fmt(remaining)}</strong></span>}
                </div>

                {daysLeft !== null && !done && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--text3)', marginBottom: '0.75rem' }}>
                    📅 {daysLeft > 0 ? `${daysLeft} dias restantes` : 'Prazo vencido'}
                    {monthlyNeeded && daysLeft > 0 && <> · guardar <strong style={{ color: 'var(--blue)' }}>R$ {monthlyNeeded}/mês</strong></>}
                  </div>
                )}

                {!done && (
                  <Btn variant="ghost" size="sm" onClick={() => setDepositGoalId(g.id)} style={{ width: '100%', justifyContent: 'center' }}>
                    <PlusCircle size={14} /> Registrar depósito
                  </Btn>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* New Goal Modal */}
      <Modal open={open} onClose={() => setOpen(false)} title="Nova Meta">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text2)', marginBottom: '0.5rem', fontWeight: 500 }}>Ícone</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {emojis.map(e => (
                <button key={e} onClick={() => setForm(f => ({ ...f, emoji: e }))} style={{
                  width: 40, height: 40, borderRadius: 8, fontSize: '1.3rem',
                  background: form.emoji === e ? 'var(--accent-dim)' : 'var(--bg3)',
                  border: `1px solid ${form.emoji === e ? 'var(--accent)' : 'var(--border)'}`, cursor: 'pointer'
                }}>{e}</button>
              ))}
            </div>
          </div>
          <Input label="Nome da meta" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Ex: iPhone novo" />
          <Input label="Valor total (R$)" type="number" value={form.targetAmount}
            onChange={e => setForm(f => ({ ...f, targetAmount: e.target.value }))} placeholder="0,00" min="0" step="0.01" />
          <Input label="Prazo (opcional)" type="date" value={form.deadline}
            onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))} />
          <Input label="Observações (opcional)" value={form.notes}
            onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Notas sobre esta meta" />
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <Btn variant="ghost" onClick={() => setOpen(false)} style={{ flex: 1, justifyContent: 'center' }}>Cancelar</Btn>
            <Btn onClick={submitGoal} style={{ flex: 1, justifyContent: 'center' }}>Criar Meta</Btn>
          </div>
        </div>
      </Modal>

      {/* Deposit Modal */}
      <Modal open={!!depositGoalId} onClose={() => setDepositGoalId(null)} title="Registrar Depósito">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Input label="Valor depositado (R$)" type="number" value={depositAmount}
            onChange={e => setDepositAmount(e.target.value)} placeholder="0,00" min="0" step="0.01" />
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Btn variant="ghost" onClick={() => setDepositGoalId(null)} style={{ flex: 1, justifyContent: 'center' }}>Cancelar</Btn>
            <Btn variant="green" onClick={submitDeposit} style={{ flex: 1, justifyContent: 'center' }}>Confirmar</Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
}
