import 'react';

function SkillBadge(props) {
  const { name, level } = props;
  return (
    <div className="skill-badge">
      <span className="skill-name">{name}</span>
      <span className="skill-level">{level}</span>
    </div>
  );
}

export default SkillBadge;