import React, { useState } from 'react';
import { Plus, Trash2, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card, fmt, Btn, Modal, Input, Select, ProgressBar } from '../components/UI';

const now = new Date();

export default function Budgets({ finance }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ categoryId: 'alimentacao', limit: '' });

  const budgetStatus = finance.getBudgetStatus(now.getFullYear(), now.getMonth());
  const catById = {};
  finance.categories.forEach(c => { catById[c.id] = c; });

  const expenseCategories = finance.categories.filter(c => !['salario', 'freelance', 'investimentos'].includes(c.id));
  const usedCategoryIds = finance.budgets.map(b => b.categoryId);
  const availableCategories = expenseCategories.filter(c => !usedCategoryIds.includes(c.id));

  const submit = () => {
    if (!form.limit) return;
    finance.addBudget({ categoryId: form.categoryId, limit: parseFloat(form.limit) });
    setForm({ categoryId: availableCategories[0]?.id || 'outros', limit: '' });
    setOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem' }}>Limites de Gastos</h2>
          <p style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>
            {new Date(now.getFullYear(), now.getMonth()).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
          </p>
        </div>
        <Btn onClick={() => setOpen(true)} disabled={availableCategories.length === 0}>
          <Plus size={16} /> Novo Limite
        </Btn>
      </div>

      {budgetStatus.length === 0 ? (
        <Card style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
          <h3 style={{ marginBottom: '0.5rem' }}>Nenhum limite definido</h3>
          <p style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>Defina limites por categoria para controlar seus gastos</p>
        </Card>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
          {budgetStatus.map(b => {
            const cat = catById[b.categoryId];
            const remaining = b.limit - b.spent;
            const over = b.spent > b.limit;
            return (
              <Card key={b.id} style={{ position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: '50%', background: (cat?.color || 'var(--accent)') + '22',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem'
                    }}>{cat?.icon || '📦'}</div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{cat?.name || b.categoryId}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text3)' }}>
                        {over
                          ? <span style={{ color: 'var(--red)', display: 'flex', alignItems: 'center', gap: 4 }}><AlertTriangle size={12} /> Limite excedido</span>
                          : <span style={{ color: 'var(--green)', display: 'flex', alignItems: 'center', gap: 4 }}><CheckCircle size={12} /> {b.percent.toFixed(0)}% usado</span>
                        }
                      </div>
                    </div>
                  </div>
                  <button onClick={() => finance.deleteBudget(b.id)} style={{
                    background: 'none', color: 'var(--text3)', padding: '0.2rem', borderRadius: 4
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text3)'}>
                    <Trash2 size={14} />
                  </button>
                </div>

                <ProgressBar value={b.percent} color={cat?.color || 'var(--accent)'} height={8} />

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--text2)' }}>Gasto: <strong style={{ color: 'var(--text)' }}>{fmt(b.spent)}</strong></span>
                  <span style={{ color: 'var(--text2)' }}>Limite: <strong style={{ color: 'var(--text)' }}>{fmt(b.limit)}</strong></span>
                </div>

                {!over && (
                  <div style={{ marginTop: '0.5rem', fontSize: '0.82rem', color: 'var(--text3)', textAlign: 'center' }}>
                    Restam <strong style={{ color: remaining < b.limit * 0.2 ? 'var(--amber)' : 'var(--green)' }}>{fmt(remaining)}</strong>
                  </div>
                )}
                {over && (
                  <div style={{ marginTop: '0.5rem', fontSize: '0.82rem', color: 'var(--red)', textAlign: 'center' }}>
                    Excedeu em <strong>{fmt(b.spent - b.limit)}</strong>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Definir Limite de Gastos">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Select label="Categoria" value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))}>
            {availableCategories.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
          </Select>
          <Input label="Limite mensal (R$)" type="number" value={form.limit}
            onChange={e => setForm(f => ({ ...f, limit: e.target.value }))} placeholder="0,00" min="0" step="0.01" />
          <p style={{ fontSize: '0.82rem', color: 'var(--text3)' }}>O limite será comparado com os gastos do mês atual.</p>
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <Btn variant="ghost" onClick={() => setOpen(false)} style={{ flex: 1, justifyContent: 'center' }}>Cancelar</Btn>
            <Btn onClick={submit} style={{ flex: 1, justifyContent: 'center' }}>Salvar</Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
}
