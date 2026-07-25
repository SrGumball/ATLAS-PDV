import { useState } from 'react';
import { Wallet, DollarSign, TrendingUp, CreditCard, QrCode, Banknote, Lock, Unlock } from 'lucide-react';

export default function CaixaPage() {
  const [caixaAberto, setCaixaAberto] = useState(false);
  const [valorInicial, setValorInicial] = useState('');
  const [observacao, setObservacao] = useState('');

  const vendas = { dinheiro: 580.50, credito: 1245.00, debito: 890.30, pix: 1320.80 };
  const totalVendas = vendas.dinheiro + vendas.credito + vendas.debito + vendas.pix;
  const sangrias = 200;
  const suprimentos = 100;
  const saldoEsperado = Number(valorInicial || 0) + vendas.dinheiro - sangrias + suprimentos;

  const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  if (!caixaAberto) {
    return (
      <div className="page-container">
        <div className="page-header"><h2>Caixa</h2></div>
        <div className="page-body">
          <div style={{ maxWidth: 400, margin: '60px auto', textAlign: 'center' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(37,99,235,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}><Lock size={36} style={{ color: '#2563eb' }} /></div>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, color: 'var(--accent)' }}>Caixa Fechado</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: 24, fontSize: 14 }}>Informe o valor inicial para abrir o caixa</p>
            <div className="form-group" style={{ marginBottom: 12, textAlign: 'left' }}>
              <label>Valor Inicial (Fundo de Troco)</label>
              <input className="form-input" type="number" step="0.01" value={valorInicial} onChange={e => setValorInicial(e.target.value)} placeholder="0,00" style={{ fontSize: 18, fontWeight: 700, textAlign: 'center' }} />
            </div>
            <div className="form-group" style={{ marginBottom: 20, textAlign: 'left' }}>
              <label>Observação</label>
              <input className="form-input" value={observacao} onChange={e => setObservacao(e.target.value)} placeholder="Operador, turno, etc." />
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 15 }} onClick={() => setCaixaAberto(true)}>
              <Unlock size={18} /> Abrir Caixa
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Caixa</h2>
        <div className="action-bar">
          <span style={{ padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: 'rgba(16,185,129,0.1)', color: '#10b981' }}>● Caixa Aberto</span>
          <button className="btn btn-danger" onClick={() => setCaixaAberto(false)}><Lock size={14} /> Fechar Caixa</button>
        </div>
      </div>
      <div className="page-body">
        <div className="dashboard-grid" style={{ marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-card-header"><span>Fundo de Troco</span><div className="icon-wrap"><Wallet size={18} /></div></div>
            <div className="stat-card-value">{fmt(Number(valorInicial || 0))}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-header"><span>Total de Vendas</span><div className="icon-wrap" style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981' }}><TrendingUp size={18} /></div></div>
            <div className="stat-card-value" style={{ color: '#10b981' }}>{fmt(totalVendas)}</div>
            <div className="stat-card-sub">{24} vendas realizadas</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-header"><span>Sangrias</span><div className="icon-wrap" style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}><DollarSign size={18} /></div></div>
            <div className="stat-card-value" style={{ color: '#ef4444' }}>-{fmt(sangrias)}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-header"><span>Saldo Esperado</span><div className="icon-wrap" style={{ background: 'rgba(37,99,235,0.1)', color: '#2563eb' }}><DollarSign size={18} /></div></div>
            <div className="stat-card-value">{fmt(saldoEsperado)}</div>
          </div>
        </div>

        <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Vendas por Forma de Pagamento</h3>
        <div className="data-table-wrapper">
          <table className="data-table">
            <thead><tr><th>Forma</th><th>Quantidade</th><th>Valor</th><th>%</th></tr></thead>
            <tbody>
              <tr><td><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Banknote size={16} style={{ color: '#10b981' }} /> Dinheiro</div></td><td>8</td><td style={{ fontWeight: 600 }}>{fmt(vendas.dinheiro)}</td><td>{((vendas.dinheiro / totalVendas) * 100).toFixed(1)}%</td></tr>
              <tr><td><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CreditCard size={16} style={{ color: '#2563eb' }} /> Crédito</div></td><td>6</td><td style={{ fontWeight: 600 }}>{fmt(vendas.credito)}</td><td>{((vendas.credito / totalVendas) * 100).toFixed(1)}%</td></tr>
              <tr><td><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CreditCard size={16} style={{ color: '#7c3aed' }} /> Débito</div></td><td>5</td><td style={{ fontWeight: 600 }}>{fmt(vendas.debito)}</td><td>{((vendas.debito / totalVendas) * 100).toFixed(1)}%</td></tr>
              <tr><td><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><QrCode size={16} style={{ color: '#0891b2' }} /> PIX</div></td><td>5</td><td style={{ fontWeight: 600 }}>{fmt(vendas.pix)}</td><td>{((vendas.pix / totalVendas) * 100).toFixed(1)}%</td></tr>
              <tr style={{ background: 'var(--bg-secondary)', fontWeight: 700 }}><td>Total</td><td>24</td><td>{fmt(totalVendas)}</td><td>100%</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
