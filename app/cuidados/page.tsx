import Navbar from '../components/Navbar';

export default function Cuidados() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: '20px', color: '#3d1534' }}>
        <h1 style={{ fontWeight: 'bold', fontSize: '25px'}}>Cuidados Essenciais com seu Felino</h1>
        <ul>
          <h2 style={{fontSize: '20px', fontWeight: 'bold'}}>1. Ambiente e Segurança:</h2>
          <li><strong style={{textDecoration: 'underline'}}>Telas de proteção:</strong>  Gatos são curiosos e ágeis. Instale redes em todas as janelas e varandas para evitar quedas e fugas.</li>
          <li><strong style={{textDecoration: 'underline'}}>Acesso à rua:</strong> Mantenha o gato sempre dentro de casa. Isso evita o risco de atropelamentos, brigas, envenenamentos e contração de doenças graves como a FIV e a FeLV.</li>
          <li><strong style={{textDecoration: 'underline'}}>Esconderijos e verticalização:</strong> Eles adoram observar o ambiente do alto. Invista em prateleiras, nichos e tocas para proporcionar um bom enriquecimento</li>
        </ul>
<br/>
        <ul>
          <h2 style={{fontSize: '20px', fontWeight: 'bold'}}>2. Alimentação e Hidratação: </h2>
          <li><strong style={{textDecoration: 'underline'}}>Nutrição adequada:</strong> Ofereça ração de qualidade (tipo Premium ou Super Premium) adequada para a idade e estilo de vida (filhote, adulto, idoso ou castrado).</li>
          <li><strong style={{textDecoration: 'underline'}}>Hidratação: </strong> Mantenha o gato sempre dentro de casa. Isso evita o risco de atropelamentos, brigas, envenenamentos e contração de doenças graves como a FIV e a FeLV.</li>
          <li><strong style={{textDecoration: 'underline'}}>Esconderijos e verticalização:</strong> Eles adoram observar o ambiente do alto. Invista em prateleiras, nichos e tocas para proporcionar um bom enriquecimento</li>
        </ul>
<br/>
        <ul>
          <h2 style={{fontSize: '20px', fontWeight: 'bold'}}>3. Higiene e Saúde: </h2>
          <li><strong style={{textDecoration: 'underline'}}>Caixa de areia:</strong> Deve estar sempre limpa, pois gatos são extremamente higiênicos. A regra geral é ter uma caixa por gato, mais uma extra, limpas diariamente.</li>
          <li><strong style={{textDecoration: 'underline'}}>Escovação: </strong> Escovar o pelo regularmente ajuda a remover os pelos mortos e evita a formação de bolas de pelo no estômago deles.</li>
          <li><strong style={{textDecoration: 'underline'}}>Veterinário:</strong>  Acompanhe a saúde do pet mantendo a carteira de vacinação e a vermifugação atualizadas, além de realizar consultas de rotina.</li>
        </ul>
        <img 
          src="https://i.pinimg.com/1200x/7d/f1/7a/7df17a5248d94ac22a4ef1188cbb4855.jpg" 
          alt="Gato deitado descansando" 
          width={400}
          height={300}
          style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '15px' }}
        />
      </main>
    </div>
  );
}

