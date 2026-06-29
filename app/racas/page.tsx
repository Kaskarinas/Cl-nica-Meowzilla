import Navbar from '../components/Navbar';

export default function Racas() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: '20px', color: '#3d1534'}}>
        <h1 style={{ fontWeight: 'bold'}}>Raças de Gatos Populares</h1>
        <h3 style={{ fontWeight: 'bold'}}>1. Persa</h3>
        <p>Persa é uma raça de gato doméstico originária do Irã, antiga Pérsia. É conhecido por sua aparência chamativa, de muita pelagem e focinho achatado.</p>
        <img 
          src="https://i.pinimg.com/1200x/51/54/68/515468847328c2c563e6aa806d84d3ca.jpg" 
          alt="Gato persa" 
          width={400}
          height={300}
          style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '15px' }}
        />
<br />
<br />
        <h3 style={{ fontWeight: 'bold'}}>2. Siamês</h3>
        <p>Gato siamês é uma raça de gato oriental, caracterizada por um corpo elegante e esguio e uma cabeça marcadamente triangular.</p>
        <img 
          src="https://i.pinimg.com/736x/8b/a6/e4/8ba6e4f3c7f21a91f12a92616febc272.jpg" 
          alt="Gato siamês"
          width={400}
          height={300} 
          style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '15px' }}
        />
<br />
<br />
        <h3 style={{ fontWeight: 'bold'}}>3. Himalaia</h3>
        <p>Himalaio é uma raça de gatos desenvolvida nos EUA e Reino Unido, e, relacionada ao gato persa e ao gato siamês.</p>
        <img 
          src="https://i.pinimg.com/736x/e8/52/ff/e852ff7c84b00828ba4093035a94f05a.jpg" 
          alt="Gato siamês"
          width={400}
          height={300} 
          style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '15px' }}
        />
<br />
<br />
        <h3 style={{ fontWeight: 'bold'}}>3. Sphynx</h3>
        <p>Sphynx, gato pelado canadense ou gato-esfinge, é uma raça de gatos originária do Canadá, e que é conhecida por não ter pelos.</p>
        <img 
          src="https://i.pinimg.com/1200x/3b/0a/09/3b0a096bc9ccd5330f88ffbcd976e42b.jpg" 
          alt="Gato siamês"
          width={400}
          height={300} 
          style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '15px' }}
        />
      </main>
    </div>
  );
}