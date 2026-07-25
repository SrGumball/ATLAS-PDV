import { useState, useRef, useEffect } from 'react';
import { Search, Trash2, ShoppingCart, X, DollarSign, CreditCard, QrCode, Banknote, Percent } from 'lucide-react';

interface Produto {
  id: number; codigo: string; nome: string; preco: number; estoque: number;
}

interface ItemCarrinho {
  produto: Produto; quantidade: number; desconto: number;
}

const catalogo: Produto[] = [
  { id: 1, codigo: '7891000100103', nome: 'Arroz Integral Tio João 5kg', preco: 18.90, estoque: 45 },
  { id: 2, codigo: '7891000200205', nome: 'Feijão Preto Camil 1kg', preco: 8.50, estoque: 80 },
  { id: 3, codigo: '7891000300307', nome: 'Óleo de Soja Soya 900ml', preco: 7.90, estoque: 60 },
  { id: 4, codigo: '7894900010015', nome: 'Coca-Cola Original 2L', preco: 8.99, estoque: 120 },
  { id: 5, codigo: '7891000400409', nome: 'Detergente Ypê Neutro 500ml', preco: 3.50, estoque: 200 },
  { id: 6, codigo: '7891000500501', nome: 'Sabão em Pó Omo 1kg', preco: 12.90, estoque: 55 },
  { id: 7, codigo: '7891000600603', nome: 'Leite Integral Ninho 1L', preco: 6.49, estoque: 90 },
  { id: 8, codigo: '7891000700705', nome: 'Açúcar Cristal União 1kg', preco: 4.99, estoque: 110 },
  { id: 9, codigo: '7891000800807', nome: 'Macarrão Espaguete Barilla 500g', preco: 5.79, estoque: 75 },
  { id: 10, codigo: '7891000900909', nome: 'Molho de Tomate Pomarola 340g', preco: 3.99, estoque: 85 },
];

interface PDVPageProps {
  onExit?: () => void;
}

export default function PDVPage({ onExit }: PDVPageProps) {
  const [busca, setBusca] = useState('');
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [showPagamento, setShowPagamento] = useState(false);
  const [formaPagamento, setFormaPagamento] = useState<string>('');
  const [descontoGeral, setDescontoGeral] = useState(0);
  const [valorRecebido, setValorRecebido] = useState('');
  const [vendaFinalizada, setVendaFinalizada] = useState(false);
  const [cpfNota, setCpfNota] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const resultados = busca.length > 0 ? catalogo.filter(p =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) || p.codigo.includes(busca)
  ) : [];

  const addItem = (p: Produto) => {
    setCarrinho(prev => {
      const existing = prev.find(i => i.produto.id === p.id);
      if (existing) {
        return prev.map(i => i.produto.id === p.id ? { ...i, quantidade: i.quantidade + 1 } : i);
      }
      return [...prev, { produto: p, quantidade: 1, desconto: 0 }];
    });
    setBusca('');
    inputRef.current?.focus();
  };

  const updateQtd = (id: number, qtd: number) => {
    if (qtd <= 0) { removeItem(id); return; }
    setCarrinho(prev => prev.map(i => i.produto.id === id ? { ...i, quantidade: qtd } : i));
  };

  const removeItem = (id: number) => setCarrinho(prev => prev.filter(i => i.produto.id !== id));

  const subtotal = carrinho.reduce((acc, i) => acc + (i.produto.preco * i.quantidade) - i.desconto, 0);
  const desconto = subtotal * (descontoGeral / 100);
  const total = subtotal - desconto;
  const troco = Number(valorRecebido) - total;

  const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const finalizarVenda = () => {
    if (!formaPagamento) return;
    if (formaPagamento === 'dinheiro' && Number(valorRecebido) < total) return;
    setVendaFinalizada(true);
  };

  const novaVenda = () => {
    setCarrinho([]); setShowPagamento(false); setFormaPagamento(''); setDescontoGeral(0);
    setValorRecebido(''); setVendaFinalizada(false); setCpfNota('');
    inputRef.current?.focus();
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'F2') { e.preventDefault(); inputRef.current?.focus(); }
      if (e.key === 'F10' && carrinho.length > 0) { e.preventDefault(); setShowPagamento(true); }
      if (e.key === 'Escape') { 
        if (showPagamento) {
          setShowPagamento(false);
        } else if (busca !== '') {
          setBusca('');
        } else if (carrinho.length === 0 && onExit) {
          onExit();
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [carrinho, showPagamento, busca, onExit]);

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'row', overflow: 'hidden' }}>
      {/* Lado Esquerdo - Produtos e Carrinho */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderRight: '1px solid var(--border)' }}>
        {/* Barra de busca */}
        <div style={{ padding: 16, borderBottom: '1px solid var(--border)', background: 'var(--bg-primary)' }}>
          <div style={{ position: 'relative' }}>
            <div className="search-bar" style={{ maxWidth: '100%' }}>
              <Search size={16} />
              <input ref={inputRef} placeholder="Buscar por código de barras ou nome do produto... (F2)" value={busca} onChange={e => setBusca(e.target.value)} />
            </div>
            {resultados.length > 0 && (
              <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-md)', zIndex: 10, maxHeight: 240, overflowY: 'auto', marginTop: 4 }}>
                {resultados.map(p => (
                  <div key={p.id} onClick={() => addItem(p)} style={{ padding: '10px 14px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eef1f5', transition: 'background 0.15s' }} onMouseEnter={e => (e.currentTarget.style.background = '#f0f4ff')} onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    <div><div style={{ fontWeight: 600, fontSize: 13 }}>{p.nome}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Cód: {p.codigo} | Estoque: {p.estoque}</div></div>
                    <div style={{ fontWeight: 700, color: 'var(--accent)', fontSize: 15 }}>{fmt(p.preco)}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 8, fontSize: 11, color: 'var(--text-muted)' }}>
            <span>F2 - Buscar</span><span>F10 - Pagamento</span><span>ESC - Cancelar</span>
          </div>
        </div>

        {/* Lista do Carrinho */}
        <div style={{ flex: 1, overflowY: 'auto', background: 'var(--bg-secondary)' }}>
          {carrinho.length === 0 ? (
            <div className="empty-state" style={{ height: '100%' }}><ShoppingCart size={56} /><p>Carrinho vazio</p><span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Busque um produto para iniciar a venda</span></div>
          ) : (
            <table className="data-table">
              <thead><tr><th>#</th><th>Produto</th><th style={{width:80}}>Qtd</th><th>Unit.</th><th>Subtotal</th><th style={{width:40}}></th></tr></thead>
              <tbody>{carrinho.map((item, i) => (
                <tr key={item.produto.id}>
                  <td style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{String(i + 1).padStart(3, '0')}</td>
                  <td><div style={{ fontWeight: 600 }}>{item.produto.nome}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{item.produto.codigo}</div></td>
                  <td><input type="number" min={1} value={item.quantidade} onChange={e => updateQtd(item.produto.id, Number(e.target.value))} style={{ width: 60, padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 4, textAlign: 'center', fontSize: 14, fontWeight: 600, fontFamily: 'inherit', background: 'var(--bg-primary)', color: 'var(--text-primary)' }} /></td>
                  <td>{fmt(item.produto.preco)}</td>
                  <td style={{ fontWeight: 700 }}>{fmt(item.produto.preco * item.quantidade)}</td>
                  <td><button className="btn btn-danger btn-sm" onClick={() => removeItem(item.produto.id)} style={{ padding: '4px 6px' }}><Trash2 size={13} /></button></td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </div>
      </div>

      {/* Lado Direito - Resumo */}
      <div style={{ width: 320, display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)' }}>
        <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: 1 }}>Resumo da Venda</h3>
            <button className="btn btn-secondary btn-sm" onClick={onExit} title="Sair do PDV (ESC com carrinho vazio)" style={{ padding: '6px' }}><X size={16} /></button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span style={{ color: 'var(--text-secondary)' }}>Itens:</span><span style={{ fontWeight: 600 }}>{carrinho.reduce((a, i) => a + i.quantidade, 0)}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span style={{ color: 'var(--text-secondary)' }}>Subtotal:</span><span style={{ fontWeight: 600 }}>{fmt(subtotal)}</span></div>
            {descontoGeral > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#10b981' }}><span>Desconto ({descontoGeral}%):</span><span style={{ fontWeight: 600 }}>-{fmt(desconto)}</span></div>}
            <div style={{ borderTop: '2px solid var(--border)', paddingTop: 16, marginTop: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-secondary)' }}>TOTAL</span>
                <span style={{ fontSize: 32, fontWeight: 900, color: 'var(--accent)' }}>{fmt(total)}</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Percent size={14} style={{ color: 'var(--text-muted)' }} />
              <input type="number" min={0} max={100} value={descontoGeral || ''} onChange={e => setDescontoGeral(Number(e.target.value))} placeholder="Desc %" style={{ width: '100%', padding: '8px 10px', border: '1px solid var(--border)', borderRadius: 4, fontSize: 13, fontFamily: 'inherit', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
            <button className="btn btn-primary" style={{ justifyContent: 'center', padding: '14px 20px', fontSize: 15 }} disabled={carrinho.length === 0} onClick={() => setShowPagamento(true)}>
              <DollarSign size={18} /> Pagamento (F10)
            </button>
            <button className="btn btn-danger" style={{ justifyContent: 'center' }} disabled={carrinho.length === 0} onClick={novaVenda}>
              Cancelar Venda
            </button>
          </div>
        </div>
      </div>

      {/* Modal de Pagamento */}
      {showPagamento && (
        <div className="modal-overlay" onClick={() => !vendaFinalizada && setShowPagamento(false)}>
          <div className="modal" style={{ maxWidth: 480 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{vendaFinalizada ? '✅ Venda Finalizada!' : 'Forma de Pagamento'}</h3>
              {!vendaFinalizada && <button className="modal-close" onClick={() => setShowPagamento(false)}><X size={18} /></button>}
            </div>
            <div className="modal-body">
              {vendaFinalizada ? (
                <div style={{ textAlign: 'center', padding: 20 }}>
                  <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--accent)', marginBottom: 8 }}>{fmt(total)}</div>
                  <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 4 }}>Pagamento: {formaPagamento === 'dinheiro' ? 'Dinheiro' : formaPagamento === 'credito' ? 'Cartão Crédito' : formaPagamento === 'debito' ? 'Cartão Débito' : 'PIX'}</div>
                  {formaPagamento === 'dinheiro' && troco > 0 && <div style={{ fontSize: 20, fontWeight: 700, color: '#10b981', marginTop: 12 }}>Troco: {fmt(troco)}</div>}
                  {cpfNota && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>CPF na Nota: {cpfNota}</div>}
                  <button className="btn btn-primary" style={{ marginTop: 24, justifyContent: 'center', width: '100%', padding: '14px' }} onClick={novaVenda}>Nova Venda</button>
                </div>
              ) : (
                <>
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: 0.5 }}>CPF na Nota (opcional)</label>
                    <input className="form-input" style={{ marginTop: 6, width: '100%' }} value={cpfNota} onChange={e => setCpfNota(e.target.value)} placeholder="000.000.000-00" />
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 900, color: 'var(--accent)', textAlign: 'center', marginBottom: 20 }}>Total: {fmt(total)}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
                    {[
                      { id: 'dinheiro', label: 'Dinheiro', icon: <Banknote size={20} />, color: '#10b981' },
                      { id: 'credito', label: 'Crédito', icon: <CreditCard size={20} />, color: '#2563eb' },
                      { id: 'debito', label: 'Débito', icon: <CreditCard size={20} />, color: '#7c3aed' },
                      { id: 'pix', label: 'PIX', icon: <QrCode size={20} />, color: '#0891b2' },
                    ].map(fp => (
                      <button key={fp.id} onClick={() => setFormaPagamento(fp.id)} style={{
                        padding: 16, border: `2px solid ${formaPagamento === fp.id ? fp.color : 'var(--border)'}`,
                        borderRadius: 'var(--radius-md)', background: formaPagamento === fp.id ? `${fp.color}10` : 'var(--bg-secondary)',
                        cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                        color: formaPagamento === fp.id ? fp.color : 'var(--text-secondary)', transition: 'var(--transition)', fontFamily: 'inherit'
                      }}>
                        {fp.icon}<span style={{ fontSize: 13, fontWeight: 600 }}>{fp.label}</span>
                      </button>
                    ))}
                  </div>
                  {formaPagamento === 'dinheiro' && (
                    <div style={{ marginBottom: 16 }}>
                      <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Valor Recebido</label>
                      <input className="form-input" type="number" step="0.01" style={{ marginTop: 6, width: '100%', fontSize: 18, fontWeight: 700, textAlign: 'center' }} value={valorRecebido} onChange={e => setValorRecebido(e.target.value)} autoFocus />
                      {Number(valorRecebido) >= total && <div style={{ textAlign: 'center', marginTop: 8, fontSize: 18, fontWeight: 700, color: '#10b981' }}>Troco: {fmt(troco)}</div>}
                    </div>
                  )}
                </>
              )}
            </div>
            {!vendaFinalizada && (
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowPagamento(false)}>Cancelar</button>
                <button className="btn btn-primary" onClick={finalizarVenda} disabled={!formaPagamento || (formaPagamento === 'dinheiro' && Number(valorRecebido) < total)}>Finalizar Venda</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
