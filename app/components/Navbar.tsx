import Link from 'next/link';

export default function Navbar() {
  const botaoEstilo = {
    display: 'inline-block',
    padding: '10px 15px',
    backgroundColor: '#feffeb',
    color: '#8e3e73',
    textDecoration: 'none',
    borderRadius: '10px',
    fontWeight: 'bold',
    fontSize: '14px',
    cursor: 'pointer'
  };

  return (
    <nav style={{ 
      padding: '15px 30px', 
      background: '#8e3e73', 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'  
    }}>
      {/* Título da Clínica*/}
      <div style={{ color: '#ffffff', fontSize: '22px', fontWeight: 'bold' }}>
        Clínica Meowzilla
      </div>

      {/* Botões de Navegação */}
      <div style={{ display: 'flex', gap: '12px' }}>
        <Link href="/" style={botaoEstilo}>
          Início
        </Link>
        
        <Link href="/racas" style={botaoEstilo}>
          Raças
        </Link>
        
        <Link href="/cuidados" style={botaoEstilo}>
          Cuidados
        </Link>
        
        <Link href="/adocao" style={botaoEstilo}>
          Adoção
        </Link>
      </div>
    </nav>
  );
}