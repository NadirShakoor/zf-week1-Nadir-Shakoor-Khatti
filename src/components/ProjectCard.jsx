import 'react';

function ProjectCard(props) {
  const { title, description, tech, link } = props;
  
  return (
    <div className="project-card">
      {/* Top dynamic neon/sky border line for premium look */}
      <div className="card-accent-line"></div>
      
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>
        
        {/* Render Tech Badges cleanly */}
        <div className="tech-tags">
          {tech && tech.map(function(t, idx) {
            return (
              <span key={idx} className="tech-tag">
                {t}
              </span>
            );
          })}
        </div>
      </div>
      
      {/* Interactive bottom link with smooth arrow sliding effect */}
      <div className="card-footer">
        <a href={link} target="_blank" rel="noreferrer" className="card-link">
          <span>View Project Code</span>
          <span className="card-arrow">&rarr;</span>
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;