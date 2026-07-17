import { useEffect } from 'react';
import SkillBadge from '../components/SkillBadge';
import { skillsData } from '../data'; 

function Skills() {
  useEffect(function() {
    document.title = "Skills | My Portfolio";
  }, []);

  return (
    <main className="container">
      <div className="skills-header">
        <span className="skills-subtitle">MY SKILLS</span>
        <h2 className="skills-main-title">Tech Stack</h2>
        <div className="title-bar"></div>
        <p className="skills-description">
          A collection of tools, technologies, and languages that I use to bring ideas to life.
        </p>
      </div>

      <div className="skills-grid">
        {skillsData.map(function(skill) {
          return (
            <SkillBadge 
              key={skill.id}
              name={skill.name}
              level={skill.level}
            />
          );
        })}
      </div>
    </main>
  );
}

export default Skills;