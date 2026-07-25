import { useState } from 'react';
import { Building2, User, Printer, Database, Save, Shield } from 'lucide-react';

export default function ConfiguracoesPage() {
  const [abaAtiva, setAbaAtiva] = useState('empresa');
  const [empresa, setEmpresa] = useState({
    razao_social: 'Atlas PDV Demonstração Ltda', nome_fantasia: 'Atlas PDV', cnpj: '12.345.678/0001-90',
    ie: '123.456.789.000', im: '12345', telefone: '(11) 3333-4444', email: 'contato@atlaspdv.com',
    cep: '01001-000', endereco: 'Rua Exemplo', numero: '100', complemento: 'Sala 01', bairro: 'Centro',
    cidade: 'São Paulo', uf: 'SP', regime_tributario: 'Simples Nacional'
  });
  const [usuario, setUsuario] = useState({ nome: 'Administrador', login: 'admin', email: 'admin@atlaspdv.com', senha: '', perfil: 'Administrador' });

  const abas = [
    { id: 'empresa', label: 'Dados da Empresa', icon: <Building2 size={16} /> },
    { id: 'usuarios', label: 'Usuários', icon: <User size={16} /> },
    { id: 'fiscal', label: 'Fiscal / NFC-e', icon: <Shield size={16} /> },
    { id: 'impressora', label: 'Impressora', icon: <Printer size={16} /> },
    { id: 'backup', label: 'Backup', icon: <Database size={16} /> },
  ];

  return (
    <div className="page-container">
      <div className="page-header"><h2>Configurações</h2></div>
      <div className="page-body" style={{ display: 'flex', gap: 20 }}>
        {/* Menu lateral */}
        <div style={{ width: 220, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {abas.map(a => (
            <button key={a.id} onClick={() => setAbaAtiva(a.id)} style={{
              padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left',
              border: `1px solid ${abaAtiva === a.id ? '#2563eb' : 'transparent'}`, borderRadius: 'var(--radius-sm)',
              background: abaAtiva === a.id ? 'rgba(37,99,235,0.06)' : 'transparent', cursor: 'pointer',
              color: abaAtiva === a.id ? '#2563eb' : 'var(--text-secondary)', fontWeight: abaAtiva === a.id ? 600 : 400,
              fontSize: 13, fontFamily: 'inherit', transition: 'var(--transition)'
            }}>
              {a.icon} {a.label}
            </button>
          ))}
        </div>

        {/* Conteúdo */}
        <div style={{ flex: 1, background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', padding: 24 }}>
          {abaAtiva === 'empresa' && (
            <>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent)', marginBottom: 20 }}>Dados da Empresa</h3>
              <div className="form-grid">
                <div className="form-group" style={{ gridColumn: 'span 2' }}><label>Razão Social</label><input className="form-input" value={empresa.razao_social} onChange={e => setEmpresa({...empresa, razao_social: e.target.value})} /></div>
                <div className="form-group"><label>Nome Fantasia</label><input className="form-input" value={empresa.nome_fantasia} onChange={e => setEmpresa({...empresa, nome_fantasia: e.target.value})} /></div>
                <div className="form-group"><label>CNPJ</label><input className="form-input" value={empresa.cnpj} onChange={e => setEmpresa({...empresa, cnpj: e.target.value})} /></div>
                <div className="form-group"><label>Inscrição Estadual</label><input className="form-input" value={empresa.ie} onChange={e => setEmpresa({...empresa, ie: e.target.value})} /></div>
                <div className="form-group"><label>Inscrição Municipal</label><input className="form-input" value={empresa.im} onChange={e => setEmpresa({...empresa, im: e.target.value})} /></div>
                <div className="form-group"><label>Telefone</label><input className="form-input" value={empresa.telefone} onChange={e => setEmpresa({...empresa, telefone: e.target.value})} /></div>
                <div className="form-group"><label>Email</label><input className="form-input" value={empresa.email} onChange={e => setEmpresa({...empresa, email: e.target.value})} /></div>
                <div className="form-group"><label>Regime Tributário</label>
                  <select className="form-input" value={empresa.regime_tributario} onChange={e => setEmpresa({...empresa, regime_tributario: e.target.value})}>
                    <option>Simples Nacional</option><option>Lucro Presumido</option><option>Lucro Real</option><option>MEI</option>
                  </select>
                </div>
                <div className="form-group"><label>CEP</label><input className="form-input" value={empresa.cep} onChange={e => setEmpresa({...empresa, cep: e.target.value})} /></div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}><label>Endereço</label><input className="form-input" value={empresa.endereco} onChange={e => setEmpresa({...empresa, endereco: e.target.value})} /></div>
                <div className="form-group"><label>Número</label><input className="form-input" value={empresa.numero} onChange={e => setEmpresa({...empresa, numero: e.target.value})} /></div>
                <div className="form-group"><label>Complemento</label><input className="form-input" value={empresa.complemento} onChange={e => setEmpresa({...empresa, complemento: e.target.value})} /></div>
                <div className="form-group"><label>Bairro</label><input className="form-input" value={empresa.bairro} onChange={e => setEmpresa({...empresa, bairro: e.target.value})} /></div>
                <div className="form-group"><label>Cidade</label><input className="form-input" value={empresa.cidade} onChange={e => setEmpresa({...empresa, cidade: e.target.value})} /></div>
                <div className="form-group"><label>UF</label><input className="form-input" value={empresa.uf} onChange={e => setEmpresa({...empresa, uf: e.target.value})} maxLength={2} /></div>
              </div>
              <div style={{ marginTop: 24 }}><button className="btn btn-primary"><Save size={16} /> Salvar Alterações</button></div>
            </>
          )}
          {abaAtiva === 'usuarios' && (
            <>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent)', marginBottom: 20 }}>Gerenciar Usuários</h3>
              <div className="form-grid">
                <div className="form-group"><label>Nome Completo</label><input className="form-input" value={usuario.nome} onChange={e => setUsuario({...usuario, nome: e.target.value})} /></div>
                <div className="form-group"><label>Login</label><input className="form-input" value={usuario.login} onChange={e => setUsuario({...usuario, login: e.target.value})} /></div>
                <div className="form-group"><label>Email</label><input className="form-input" value={usuario.email} onChange={e => setUsuario({...usuario, email: e.target.value})} /></div>
                <div className="form-group"><label>Nova Senha</label><input className="form-input" type="password" value={usuario.senha} onChange={e => setUsuario({...usuario, senha: e.target.value})} placeholder="Deixe em branco para manter" /></div>
                <div className="form-group"><label>Perfil de Acesso</label>
                  <select className="form-input" value={usuario.perfil} onChange={e => setUsuario({...usuario, perfil: e.target.value})}>
                    <option>Administrador</option><option>Gerente</option><option>Caixa</option><option>Estoquista</option><option>Vendedor</option>
                  </select>
                </div>
              </div>
              <div style={{ marginTop: 24 }}><button className="btn btn-primary"><Save size={16} /> Salvar</button></div>
            </>
          )}
          {abaAtiva === 'fiscal' && (
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent)', marginBottom: 20 }}>Configurações Fiscais</h3>
              <div className="form-grid">
                <div className="form-group"><label>Série NFC-e</label><input className="form-input" placeholder="1" /></div>
                <div className="form-group"><label>Número Atual NFC-e</label><input className="form-input" placeholder="000001" /></div>
                <div className="form-group"><label>Ambiente</label><select className="form-input"><option>Homologação</option><option>Produção</option></select></div>
                <div className="form-group"><label>CSC (Token)</label><input className="form-input" placeholder="Token do contribuinte" /></div>
                <div className="form-group"><label>ID CSC</label><input className="form-input" placeholder="000001" /></div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}><label>Certificado Digital (A1)</label><input className="form-input" type="file" /></div>
                <div className="form-group"><label>Senha do Certificado</label><input className="form-input" type="password" placeholder="••••••" /></div>
              </div>
              <div style={{ marginTop: 24 }}><button className="btn btn-primary"><Save size={16} /> Salvar</button></div>
            </div>
          )}
          {abaAtiva === 'impressora' && (
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent)', marginBottom: 20 }}>Configuração de Impressora</h3>
              <div className="form-grid">
                <div className="form-group"><label>Tipo de Impressora</label><select className="form-input"><option>Térmica 80mm</option><option>Térmica 58mm</option><option>Impressora A4</option><option>Nenhuma</option></select></div>
                <div className="form-group"><label>Porta</label><input className="form-input" placeholder="USB001, COM1, etc." /></div>
                <div className="form-group"><label>Imprimir Cupom ao Finalizar</label><select className="form-input"><option>Sim</option><option>Não</option></select></div>
                <div className="form-group"><label>Número de Vias</label><select className="form-input"><option>1</option><option>2</option></select></div>
              </div>
              <div style={{ marginTop: 24, display: 'flex', gap: 10 }}>
                <button className="btn btn-secondary"><Printer size={16} /> Teste de Impressão</button>
                <button className="btn btn-primary"><Save size={16} /> Salvar</button>
              </div>
            </div>
          )}
          {abaAtiva === 'backup' && (
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent)', marginBottom: 20 }}>Backup de Dados</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="stat-card"><div className="stat-card-header"><span>Último Backup</span></div><div style={{ fontWeight: 600, fontSize: 14 }}>24/07/2026 às 18:00</div><div className="stat-card-sub">backup_atlas_20260724.db</div></div>
                <div className="form-group"><label>Backup Automático</label><select className="form-input"><option>Diário</option><option>Semanal</option><option>Mensal</option><option>Desativado</option></select></div>
                <div className="form-group"><label>Local do Backup</label><input className="form-input" placeholder="/home/user/backups/" /></div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button className="btn btn-primary"><Database size={16} /> Fazer Backup Agora</button>
                  <button className="btn btn-secondary"><Database size={16} /> Restaurar Backup</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
