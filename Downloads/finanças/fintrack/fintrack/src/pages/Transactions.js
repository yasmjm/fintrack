import React, { useState } from 'react';
import { Plus, Trash2, Search } from 'lucide-react';
import { Card, fmt, Btn, Modal, Input, Select } from '../components/UI';

export default function Transactions({ finance }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [form, setForm] = useState({ type: 'expense', description: '', amount: '', categoryId: 'outros', date: new Date().toISOString().split('T')[0], notes: '' });

  const catById = {};
  finance.categories.forEach(c => { catById[c.id] = c; });

  const txs = finance.transactions.filter(t => {
    const matchSearch = t.description.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === 'all' || t.type === filterType;
    return matchSearch && matchType;
  });

  const submit = () => {
    if (!form.description || !form.amount || !form.date) return;
    finance.addTransaction({ ...form, amount: parseFloat(form.amount) });
    setForm({ type: 'expense', description: '', amount: '', categoryId: 'outros', date: new Date().toISOString().split('T')[0], notes: '' });
    setOpen(false);
  };

  const incomeCategories = finance.categories.filter(c => ['salario', 'freelance', 'investimentos'].includes(c.id));
  const expenseCategories = finance.categories.filter(c => !['salario', 'freelance', 'investimentos'].includes(c.id));
  const cats = form.type === 'income' ? incomeCategories : expenseCategories;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 style={{ fontSize: '1.8rem' }}>Transações</h2>
        <Btn onClick={() => setOpen(true)}><Plus size={16} /> Nova Transação</Btn>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
          <Search size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text3)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar transações..."
            style={{ width: '100%', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', padding: '0.6rem 0.9rem 0.6rem 2rem', fontSize: '0.9rem' }} />
        </div>
        {['all', 'income', 'expense'].map(t => (
          <button key={t} onClick={() => setFilterType(t)} style={{
            background: filterType === t ? 'var(--accent)' : 'var(--bg2)',
            border: `1px solid ${filterType === t ? 'var(--accent)' : 'var(--border)'}`,
            color: filterType === t ? '#fff' : 'var(--text2)',
            borderRadius: 8, padding: '0.6rem 1rem', fontSize: '0.85rem', cursor: 'pointer'
          }}>
            {t === 'all' ? 'Todos' : t === 'income' ? '↑ Entradas' : '↓ Saídas'}
          </button>
        ))}
      </div>

      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {txs.length === 0 ? (
          <p style={{ color: 'var(--text3)', textAlign: 'center', padding: '2rem', fontSize: '0.9rem' }}>Nenhuma transação encontrada</p>
        ) : (
          <div>
            {txs.map((tx, i) => {
              const cat = catById[tx.categoryId];
              return (
                <div key={tx.id} style={{
                  display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.5rem',
                  borderBottom: i < txs.length - 1 ? '1px solid var(--border)' : 'none',
                  transition: 'background 0.1s'
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: tx.type === 'income' ? 'var(--green-dim)' : 'var(--red-dim)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0
                  }}>
                    {cat?.icon || '💰'}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tx.description}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text3)' }}>
                      {cat?.name} · {new Date(tx.date).toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                  {tx.notes && <div style={{ fontSize: '0.78rem', color: 'var(--text3)', maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tx.notes}</div>}
                  <div style={{ fontWeight: 700, color: tx.type === 'income' ? 'var(--green)' : 'var(--red)', flexShrink: 0 }}>
                    {tx.type === 'income' ? '+' : '-'}{fmt(tx.amount)}
                  </div>
                  <button onClick={() => finance.deleteTransaction(tx.id)} style={{
                    background: 'none', color: 'var(--text3)', padding: '0.3rem', borderRadius: 6, transition: 'color 0.15s'
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text3)'}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Nova Transação">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Type toggle */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            {['expense', 'income'].map(t => (
              <button key={t} onClick={() => setForm(f => ({ ...f, type: t, categoryId: t === 'income' ? 'salario' : 'outros' }))}
                style={{
                  padding: '0.65rem', borderRadius: 8, fontWeight: 500, fontSize: '0.9rem', cursor: 'pointer',
                  background: form.type === t ? (t === 'income' ? 'var(--green-dim)' : 'var(--red-dim)') : 'var(--bg3)',
                  color: form.type === t ? (t === 'income' ? 'var(--green)' : 'var(--red)') : 'var(--text2)',
                  border: `1px solid ${form.type === t ? (t === 'income' ? 'var(--green)' : 'var(--red)') + '44' : 'var(--border)'}`,
                }}>
                {t === 'income' ? '↑ Entrada' : '↓ Saída'}
              </button>
            ))}
          </div>

          <Input label="Descrição" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Ex: Almoço" />
          <Input label="Valor (R$)" type="number" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} placeholder="0,00" min="0" step="0.01" />
          <Select label="Categoria" value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))}>
            {cats.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
          </Select>
          <Input label="Data" type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
          <Input label="Observações (opcional)" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Opcional" />

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <Btn variant="ghost" onClick={() => setOpen(false)} style={{ flex: 1, justifyContent: 'center' }}>Cancelar</Btn>
            <Btn onClick={submit} style={{ flex: 1, justifyContent: 'center' }}>Salvar</Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
}
