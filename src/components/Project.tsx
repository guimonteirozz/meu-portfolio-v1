import React from "react";
import "../assets/styles/Project.scss";
import { personalProject } from "../data/info";

function Project() {
  return (
    <div className="projects-container" id="projects">
      <h1>Projetos Pessoais</h1>
      <div className="projects-grid">
        <div className="project">
          <a href={personalProject.link1} target="_blank" rel="noreferrer">
            <img
              src={personalProject.img1}
              className="zoom"
              alt="thumbnail"
              width="100%"
            />
          </a>
          <a href={personalProject.link1} target="_blank" rel="noreferrer">
            <h2>{personalProject.title1}</h2>
          </a>
          <p>{personalProject.description1}</p>
        </div>
        <div className="project">
          <a
            href="https://yujisatojr.itch.io/highspeedchase"
            target="_blank"
            rel="noreferrer"
          >
            <img src={personalProject.img2} className="zoom" alt="thumbnail" width="100%" />
          </a>
          <a
            href={personalProject.link2}
            target="_blank"
            rel="noreferrer"
          >
            <h2>{personalProject.title2}</h2>
          </a>
          <p>
            {personalProject.description2}
          </p>
        </div>
        <div className="project">
          <a
            href={personalProject.link3}
            target="_blank"
            rel="noreferrer"
          >
            <img src={personalProject.img3} className="zoom" alt="thumbnail" width="100%" />
          </a>
          <a
            href={personalProject.link3}
            target="_blank"
            rel="noreferrer"
          >
            <h2>{personalProject.title3}</h2>
          </a>
          <p>
            {personalProject.description3}
          </p>
        </div>
        <div className="project">
          <a
            href={personalProject.link4}
            target="_blank"
            rel="noreferrer"
          >
            <img src={personalProject.img4} className="zoom" alt="thumbnail" width="100%" />
          </a>
          <a
            href={personalProject.link4}
            target="_blank"
            rel="noreferrer"
          >
            <h2>{personalProject.title4}</h2>
          </a>
          <p>
            {personalProject.description4}
          </p>
        </div>
        <div className="project">
          <a href={personalProject.link5} target="_blank" rel="noreferrer">
            <img src={personalProject.img5} className="zoom" alt="thumbnail" width="100%" />
          </a>
          <a href={personalProject.link5} target="_blank" rel="noreferrer">
            <h2>{personalProject.title5}</h2>
          </a>
          <p>
            {personalProject.description5}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Project;
