import AtlasLogo from '../components/AtlasLogo';

export default function HomePage() {
  return (
    <div className="main-content">
      <div className="hero-logo">
        <AtlasLogo size={220} />
        <p className="hero-slogan">Simples. Completo. Seu Negócio.</p>
      </div>
    </div>
  );
}
