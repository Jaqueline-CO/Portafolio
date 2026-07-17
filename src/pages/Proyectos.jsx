import ProjectCard from '../components/ProjectCard';
import fitweekImg from '../assets/fitweek-planner.png';
import '../styles/Proyectos.css';

function Proyectos() {
  return (
    <section className="proyectos">
      <h1>Mis Proyectos</h1>
      <div className="projects-grid">
        <ProjectCard
          title="Fitweek Planner"
          description="Aplicación web desarrollada con React, Vite y React Router para la gestión de
          rutinas de entrenamiento. Permite consultar ejercicios por día, visualizar series,
          repeticiones, RIR y videos demostrativos mediante una interfaz responsiva
          optimizada para dispositivos móviles y escritorio. Desplegada con GitHub Pages
          utilizando Git para el control de versiones."
          image={fitweekImg}
          demoLink="https://jaqueline-co.github.io/Fitweek-Planner/"
          repoLink="https://github.com/Jaqueline-CO/Fitweek-Planner.git"
          tech="React, Vite, React Router, Git, GitHub Pages"
        />
      </div>
    </section>
  );
}

export default Proyectos;