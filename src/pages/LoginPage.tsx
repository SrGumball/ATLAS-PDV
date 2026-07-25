import { useState } from 'react';
import { Lock, User, LogIn, AlertCircle } from 'lucide-react';
import AtlasLogo from '../components/AtlasLogo';

interface LoginPageProps {
  onLogin: (user: any) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    setLoading(true);

    // Simulação de delay de rede
    setTimeout(() => {
      if (login === 'admin' && senha === 'admin') {
        onLogin({ id: 1, nome: 'Administrador', login: 'admin', perfil: 'Admin' });
      } else {
        setErro('Credenciais inválidas. Use admin / admin');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-secondary)' }}>
      <div style={{ display: 'flex', width: 900, height: 500, background: 'var(--bg-primary)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden' }}>
        
        {/* Lado Esquerdo - Branding */}
        <div style={{ flex: 1, background: 'linear-gradient(135deg, #0d1b3e 0%, #2563eb 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', padding: 40, textAlign: 'center' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: 20, borderRadius: '50%', marginBottom: 24, backdropFilter: 'blur(10px)' }}>
            <AtlasLogo width={100} height={100} color="#ffffff" />
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, letterSpacing: 1 }}>ATLAS PDV</h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', lineHeight: 1.5 }}>
            Sistema completo de gestão empresarial e frente de caixa. <br/>Acesse para continuar.
          </p>
        </div>

        {/* Lado Direito - Form */}
        <div style={{ flex: 1, padding: '40px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>Bem-vindo de volta</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Insira suas credenciais para acessar o sistema.</p>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {erro && (
              <div style={{ padding: '12px 16px', background: 'rgba(239,68,68,0.1)', color: '#ef4444', borderRadius: 'var(--radius-sm)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertCircle size={16} /> {erro}
              </div>
            )}

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Usuário</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, bottom: 0, left: 14, display: 'flex', alignItems: 'center', color: 'var(--text-muted)' }}><User size={18} /></div>
                <input className="form-input" style={{ paddingLeft: 42 }} value={login} onChange={e => setLogin(e.target.value)} placeholder="Seu nome de usuário" autoFocus />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Senha</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, bottom: 0, left: 14, display: 'flex', alignItems: 'center', color: 'var(--text-muted)' }}><Lock size={18} /></div>
                <input className="form-input" type="password" style={{ paddingLeft: 42 }} value={senha} onChange={e => setSenha(e.target.value)} placeholder="••••••••" />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 14, justifyContent: 'center', fontSize: 15, marginTop: 10 }} disabled={loading}>
              {loading ? 'Autenticando...' : <><LogIn size={18} /> Acessar Sistema</>}
            </button>
          </form>

          <div style={{ marginTop: 'auto', textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            &copy; {new Date().getFullYear()} Atlas Tecnologia. Todos os direitos reservados.
          </div>
        </div>

      </div>
    </div>
  );
}
