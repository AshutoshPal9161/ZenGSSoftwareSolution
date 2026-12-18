import React from 'react'

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-image">
        <img src={project[0]} alt="" />
      </div>
      <h3>{project[1]}</h3>
      <p>{project[2]}</p>
      <small>{project[3]}</small>
    </div>
  );
}

export default ProjectCard;