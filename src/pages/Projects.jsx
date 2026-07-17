import { useEffect } from 'react';
import ProjectCard from '../components/ProjectCard';
import { projectsData } from '../data'; 

function Projects() {
  useEffect(function() {
    document.title = "Projects | My Portfolio";
  }, []);

  return (
    <main className="container">
      <h2>My Projects</h2>
      <p style={{ color: '#94a3b8', marginBottom: '30px' }}>Selected work and practical assignments.</p>
      <div className="projects-grid">
        {projectsData.map(function(project) {
          return (
            <ProjectCard 
              key={project.id}
              title={project.title}
              description={project.description}
              tech={project.tech}
              link={project.link}
            />
          );
        })}
      </div>
    </main>
  );
}

export default Projects;