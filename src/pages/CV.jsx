import '../styles/CV.css';

const skills = [
  { name: 'JavaScript', icon: 'javascript/javascript-original' },
  { name: 'TypeScript', icon: 'typescript/typescript-original' },
  { name: 'Python', icon: 'python/python-original' },
  { name: 'C#', icon: 'csharp/csharp-original' },
  { name: 'Swift', icon: 'swift/swift-original' },
  { name: 'React', icon: 'react/react-original' },
  { name: 'Node.js', icon: 'nodejs/nodejs-original' },
  { name: 'Vue.js', icon: 'vuejs/vuejs-original' },
  { name: 'Nuxt.js', icon: 'nuxtjs/nuxtjs-original' },
  { name: 'Express.js', icon: 'express/express-original' },
  { name: 'MySQL', icon: 'mysql/mysql-original' },
  { name: 'SQL Server', icon: 'microsoftsqlserver/microsoftsqlserver-original' },
  { name: 'MongoDB', icon: 'mongodb/mongodb-original' },
  { name: 'Git', icon: 'git/git-original' },
  { name: 'GitHub', icon: 'github/github-original' },
];

function CV() {
  return (
    <section className="cv">
      <div className="cv-header">
        <h1>Jaqueline Cruz Obregón</h1>
        <h2>Ingeniera en Desarrollo de Software</h2>
        <a href="/CV-Jaqueline-Cuz-Software-Engineer.pdf" download className="btn">
          Descargar CV (PDF)
        </a>
      </div>

      <div className="cv-section">
        <h3>Sobre mí</h3>
        <p>
          Ingeniera en desarrollo de software con experiencia en desarrollo front-end,
          back-end, y bases de datos SQL/NoSQL. Enfocada en crear aplicaciones seguras,
          escalables y alineadas a buenas prácticas de desarrollo.
        </p>
      </div>

      <div className="cv-section">
        <h3>Experiencia</h3>
        <div className="cv-item">
          <h4>Desarrollador Full-Stack | Ultralink</h4>
          <span className="cv-date">Enero 2025 - Enero 2026</span>
          <ul>
            <li>Responsable del ciclo de vida completo del desarrollo de una aplicación web, desde la fase de diseño de UI/UX hasta la implementación.</li>
            <li>Desarrollo front-end con Vue.js/Nuxt.js y JavaScript, con diseño responsivo mobile-first.</li>
            <li>Diseño y construcción de una API RESTful robusta con Node.js y Express.js.</li>
            <li>Administración y optimización de base de datos MongoDB, incluyendo diseño de schemas y consultas eficientes.</li>
            <li>Lideré el diseño, desarrollo e implementación de módulos clave dentro de un CRM para el sector de telecomunicaciones.</li>
            <li>Optimización del flujo de gestión de nuevos clientes, asegurando captura y validación de datos esenciales.</li>
            <li>Integración de mapas interactivos y desarrollo de dashboards para visualización analítica.</li>
          </ul>
        </div>
      </div>

      <div className="cv-section">
        <h3>Habilidades Técnicas</h3>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-item" key={skill.name}>
              <img
                src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon}.svg`}
                alt={skill.name}
                className="skill-icon"
              />
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="cv-section">
        <h3>Herramientas y Metodologías</h3>
        <div className="cv-skills">
          <div>
            <h4>Herramientas</h4>
            <p>Git/GitHub, Postman, Word, Excel.</p>
          </div>
          <div>
            <h4>Metodologías</h4>
            <p>Scrum, Code Review.</p>
          </div>
          <div>
            <h4>Habilidades blandas</h4>
            <p>Trabajo en equipo, adaptabilidad y aprendizaje rápido, resolución de problemas, manejo del estrés, organización y seguimiento de actividades.</p>
          </div>
        </div>
      </div>

      <div className="cv-section">
        <h3>Educación</h3>
        <div className="cv-item">
          <h4>Ingeniería en Sistemas Computacionales</h4>
          <span className="cv-date">2019 - 2025</span>
          <p>Instituto Tecnológico de Nuevo Laredo</p>
        </div>
      </div>

      <div className="cv-section">
        <h3>Certificaciones</h3>
        <div className="cv-item">
          <h4>CISCO Networking Academy</h4>
          <p>Introduction to Packet Tracer, Networking Basics</p>
          <a href="https://www.credly.com/users/jaqueline-cruz.907902df" target="_blank" rel="noopener noreferrer">
            Ver credencial
          </a>
        </div>
      </div>
    </section>
  );
}

export default CV;