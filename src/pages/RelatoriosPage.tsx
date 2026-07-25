import { useState } from 'react';
import { BarChart3, Download, Calendar } from 'lucide-react';

type TipoRelatorio = 'vendas' | 'produtos' | 'clientes' | 'estoque' | 'financeiro';

const relatorios: { id: TipoRelatorio; nome: string; descricao: string }[] = [
  { id: 'vendas', nome: 'Vendas por Período', descricao: 'Relatório detalhado de vendas com totais por dia, forma de pagamento e vendedor' },
  { id: 'produtos', nome: 'Produtos Mais Vendidos', descricao: 'Ranking dos produtos mais vendidos por quantidade e faturamento' },
  { id: 'clientes', nome: 'Clientes Mais Frequentes', descricao: 'Lista de clientes com maior volume de compras e ticket médio' },
  { id: 'estoque', nome: 'Movimentação de Estoque', descricao: 'Entradas e saídas de estoque por período com saldo final' },
  { id: 'financeiro', nome: 'Fluxo de Caixa', descricao: 'Receitas e despesas com projeção de fluxo de caixa futuro' },
];

const dadosVendas = [
  { data: '24/07/2026', vendas: 24, total: 4036.60, dinheiro: 580.50, cartao: 2135.30, pix: 1320.80 },
  { data: '23/07/2026', vendas: 31, total: 5280.40, dinheiro: 920.00, cartao: 2800.40, pix: 1560.00 },
  { data: '22/07/2026', vendas: 18, total: 2890.20, dinheiro: 450.20, cartao: 1540.00, pix: 900.00 },
  { data: '21/07/2026', vendas: 27, total: 4150.80, dinheiro: 780.80, cartao: 2200.00, pix: 1170.00 },
  { data: '20/07/2026', vendas: 22, total: 3420.50, dinheiro: 620.50, cartao: 1900.00, pix: 900.00 },
];

export default function RelatoriosPage() {
  const [relSelecionado, setRelSelecionado] = useState<TipoRelatorio>('vendas');
  const [dataInicio, setDataInicio] = useState('2026-07-20');
  const [dataFim, setDataFim] = useState('2026-07-24');

  const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const totalPeriodo = dadosVendas.reduce((a, d) => a + d.total, 0);
  const totalVendas = dadosVendas.reduce((a, d) => a + d.vendas, 0);

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Relatórios</h2>
        <button className="btn btn-primary"><Download size={16} /> Exportar</button>
      </div>
      <div className="page-body">
        <div style={{ display: 'flex', gap: 20 }}>
          {/* Lista de Relatórios */}
          <div style={{ width: 280, flexShrink: 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {relatorios.map(r => (
                <button key={r.id} onClick={() => setRelSelecionado(r.id)} style={{
                  padding: '14px 16px', textAlign: 'left', border: `1px solid ${relSelecionado === r.id ? '#2563eb' : 'var(--border)'}`,
                  borderRadius: 'var(--radius-sm)', background: relSelecionado === r.id ? 'rgba(37,99,235,0.06)' : 'var(--bg-primary)',
                  cursor: 'pointer', transition: 'var(--transition)', fontFamily: 'inherit'
                }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: relSelecionado === r.id ? '#2563eb' : 'var(--text-primary)', marginBottom: 4 }}>{r.nome}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{r.descricao}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Conteúdo do Relatório */}
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'center' }}>
              <Calendar size={16} style={{ color: 'var(--text-muted)' }} />
              <input className="form-input" type="date" value={dataInicio} onChange={e => setDataInicio(e.target.value)} style={{ width: 160 }} />
              <span style={{ color: 'var(--text-muted)' }}>até</span>
              <input className="form-input" type="date" value={dataFim} onChange={e => setDataFim(e.target.value)} style={{ width: 160 }} />
            </div>

            <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
              <div className="stat-card" style={{ flex: 1 }}><div className="stat-card-header"><span>Total Período</span></div><div className="stat-card-value" style={{ fontSize: 22 }}>{fmt(totalPeriodo)}</div></div>
              <div className="stat-card" style={{ flex: 1 }}><div className="stat-card-header"><span>Vendas</span></div><div className="stat-card-value" style={{ fontSize: 22 }}>{totalVendas}</div></div>
              <div className="stat-card" style={{ flex: 1 }}><div className="stat-card-header"><span>Ticket Médio</span></div><div className="stat-card-value" style={{ fontSize: 22 }}>{fmt(totalPeriodo / totalVendas)}</div></div>
            </div>

            <div className="data-table-wrapper"><table className="data-table">
              <thead><tr><th>Data</th><th>Vendas</th><th>Dinheiro</th><th>Cartão</th><th>PIX</th><th>Total</th></tr></thead>
              <tbody>
                {dadosVendas.map((d, i) => (
                  <tr key={i}><td>{d.data}</td><td>{d.vendas}</td><td>{fmt(d.dinheiro)}</td><td>{fmt(d.cartao)}</td><td>{fmt(d.pix)}</td><td style={{ fontWeight: 700 }}>{fmt(d.total)}</td></tr>
                ))}
                <tr style={{ background: 'var(--bg-secondary)', fontWeight: 700 }}>
                  <td>Total</td><td>{totalVendas}</td>
                  <td>{fmt(dadosVendas.reduce((a, d) => a + d.dinheiro, 0))}</td>
                  <td>{fmt(dadosVendas.reduce((a, d) => a + d.cartao, 0))}</td>
                  <td>{fmt(dadosVendas.reduce((a, d) => a + d.pix, 0))}</td>
                  <td>{fmt(totalPeriodo)}</td>
                </tr>
              </tbody>
            </table></div>
          </div>
        </div>
      </div>
    </div>
  );
}
