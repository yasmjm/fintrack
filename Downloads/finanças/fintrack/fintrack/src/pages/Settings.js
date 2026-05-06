import React, { useRef } from 'react';
import { Download, Upload, Trash2, Info } from 'lucide-react';
import { Card, Btn, Modal } from '../components/UI';
import { useState } from 'react';

export default function Settings({ finance }) {
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const fileInput = useRef(null);

  const exportData = () => {
    const dataToExport = {
      transactions: finance.transactions,
      budgets: finance.budgets,
      goals: finance.goals,
      exportedAt: new Date().toISOString(),
    };
    const json = JSON.stringify(dataToExport, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fintrack-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importData = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result);
        if (data.transactions && data.budgets && data.goals) {
          localStorage.setItem('fintrack_v1', JSON.stringify({
            transactions: data.transactions,
            budgets: data.budgets,
            goals: data.goals,
            categories: finance.categories,
          }));
          window.location.reload();
        } else {
          alert('Arquivo inválido. Certifique-se de que é um backup do FinTrack.');
        }
      } catch (err) {
        alert('Erro ao importar arquivo: ' + err.message);
      }
    };
    reader.readAsText(file);
  };

  const deleteAllData = () => {
    localStorage.removeItem('fintrack_v1');
    window.location.reload();
  };

  const stats = {
    transactions: finance.transactions.length,
    budgets: finance.budgets.length,
    goals: finance.goals.length,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: 600 }}>
      <div>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Configurações</h2>
        <p style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>Gerenciamento de dados e backup</p>
      </div>

      {/* Info Card */}
      <Card style={{ background: 'var(--blue-dim)', borderColor: 'var(--blue)33', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
        <Info size={20} style={{ color: 'var(--blue)', flexShrink: 0, marginTop: '0.1rem' }} />
        <div style={{ fontSize: '0.9rem', color: 'var(--text)', lineHeight: 1.6 }}>
          Todos os seus dados são armazenados <strong>localmente no seu navegador</strong>. Nenhuma informação é enviada para servidores.
          Faça backup regularmente para não perder seus dados.
        </div>
      </Card>

      {/* Data Stats */}
      <Card>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Resumo dos Dados</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.3rem' }}>{stats.transactions}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text2)' }}>Transações</div>
          </div>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--blue)', marginBottom: '0.3rem' }}>{stats.budgets}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text2)' }}>Limites</div>
          </div>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--green)', marginBottom: '0.3rem' }}>{stats.goals}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text2)' }}>Metas</div>
          </div>
        </div>
      </Card>

      {/* Backup & Export */}
      <Card>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Backup e Importação</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Btn onClick={exportData} variant="ghost" style={{ justifyContent: 'center', width: '100%' }}>
            <Download size={16} /> Fazer Backup
          </Btn>
          <Btn onClick={() => fileInput.current?.click()} variant="ghost" style={{ justifyContent: 'center', width: '100%' }}>
            <Upload size={16} /> Restaurar Backup
          </Btn>
          <input
            ref={fileInput}
            type="file"
            accept=".json"
            onChange={importData}
            style={{ display: 'none' }}
          />
          <p style={{ fontSize: '0.8rem', color: 'var(--text3)', textAlign: 'center', marginTop: '0.5rem' }}>
            Salve seus dados em um arquivo .json para restaurar depois
          </p>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card style={{ borderColor: 'var(--red)33' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', color: 'var(--red)' }}>Zona de Risco</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Btn onClick={() => setDeleteConfirm(true)} variant="danger" style={{ justifyContent: 'center', width: '100%' }}>
            <Trash2 size={16} /> Apagar Todos os Dados
          </Btn>
          <p style={{ fontSize: '0.8rem', color: 'var(--text3)', textAlign: 'center' }}>
            Esta ação é irreversível. Todos os seus dados serão deletados permanentemente.
          </p>
        </div>
      </Card>

      {/* About */}
      <Card style={{ background: 'var(--accent-dim)', borderColor: 'var(--accent)33' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', fontWeight: 600 }}>Sobre FinTrack</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text2)', lineHeight: 1.6 }}>
          Uma plataforma de controle financeiro pessoal construída para simplificar seu dia a dia.
          Registre entradas, saídas, defina limites e planeje suas compras com facilidade.
        </p>
        <p style={{ fontSize: '0.8rem', color: 'var(--text3)', marginTop: '1rem' }}>
          v1.0 • 2024
        </p>
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal open={deleteConfirm} onClose={() => setDeleteConfirm(false)} title="Confirmar Exclusão">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'var(--red-dim)', borderRadius: 8, color: 'var(--red)' }}>
            <strong>Aviso:</strong> Esta ação não pode ser desfeita. Todos os seus dados (transações, limites, metas) serão excluídos permanentemente.
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Btn variant="ghost" onClick={() => setDeleteConfirm(false)} style={{ flex: 1, justifyContent: 'center' }}>
              Cancelar
            </Btn>
            <Btn variant="danger" onClick={deleteAllData} style={{ flex: 1, justifyContent: 'center' }}>
              Sim, Deletar Tudo
            </Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
}
