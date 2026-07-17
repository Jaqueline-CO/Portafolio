import perfilImg from '../assets/perfil.jpeg';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  return (
    <section className="home">
      <img src={perfilImg} alt="Jaqueline Cruz Obregón" className="home-photo" />
      <h1>Jaqueline Cruz Obregón</h1>
      <h2>Software Engineer | Full Stack Developer</h2>
      <p>
        Ingeniera en Desarrollo de Software especializada en el desarrollo de aplicaciones web modernas. Me apasiona construir soluciones eficientes, escalables y centradas en la experiencia del usuario, aplicando buenas prácticas tanto en front-end como en back-end.
      </p>
      <div className="home-links">
        <Link to="/proyectos" className="btn">Ver Proyectos</Link>
        <Link to="/cv" className="btn">Ver CV</Link>
        <Link to="/contacto" className="btn">Contáctame</Link>
      </div>
    </section>
  );
}

export default Home;