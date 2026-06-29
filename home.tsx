import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{ padding: '20px', background: '#f0f0f0', display: 'flex', gap: '15px' }}>
      <Link href="/">Início</Link>
      <Link href="/racas">Raças</Link>
      <Link href="/cuidados">Cuidados</Link>
      <Link href="/adocao">Adoção</Link>
    </nav>
  );
}