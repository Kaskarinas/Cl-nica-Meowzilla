import Navbar from './components/Navbar';

export default function Home() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: '20px' }}>
        <h1>Mundo dos Gatinhos 🐾</h1>
        <p>Bem-vindo ao portal definitivo sobre o universo felino. Aqui você encontra tudo sobre raças, cuidados e como adotar seu novo melhor amigo!</p>
        <img 
          src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500" 
          alt="Gatinho olhando para a câmera" 
          style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '15px' }}
        />
      </main>
    </div>
  );
}