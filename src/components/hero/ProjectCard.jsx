import React from 'react'

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-image">
        <span>Li</span>
      </div>
      <h3>{project[0]}</h3>
      <p>{project[1]}</p>
      <small>{project[2]}</small>
    </div>
  );
}

export default ProjectCard;