import '../styles/Contacto.css';

function Contacto() {
  return (
    <section className="contacto">
      <h1>Contáctame</h1>
      <p>Estoy disponible para colaborar en nuevos proyectos, oportunidades laborales o resolver cualquier consulta. Será un gusto conversar contigo.</p>

      <div className="contacto-links">
        <a href="mailto:jaobr1520@gmail.com" className="contacto-item">
          <span className="contacto-icon">📧</span>
          <span className="contacto-text">
            <span className="contacto-title">Correo</span>
            <span className="contacto-desc">jaobr1520@gmail.com</span>
          </span>
        </a>

        <a
          href="https://www.linkedin.com/in/jaqueline-obreg%C3%B3n"
          target="_blank"
          rel="noopener noreferrer"
          className="contacto-item"
        >
          <span className="contacto-icon">💼</span>
          <span className="contacto-text">
            <span className="contacto-title">LinkedIn</span>
            <span className="contacto-desc">Visita mi perfil de LinkedIn.</span>
          </span>
        </a>

        <a
          href="https://github.com/Jaqueline-CO"
          target="_blank"
          rel="noopener noreferrer"
          className="contacto-item"
        >
          <span className="contacto-icon">💻</span>
          <span className="contacto-text">
            <span className="contacto-title">GitHub</span>
            <span className="contacto-desc">Explora el código de mis proyectos.</span>
          </span>
        </a>
      </div>
    </section>
  );
}

export default Contacto;