import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Footer.scss'
import { personalInfo, socialLinks } from "../data/info";

function Footer() {
  return (
    <footer>
  <div>
    <a href={socialLinks.github} target="_blank" rel="noreferrer">
      <GitHubIcon />
    </a>
    <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">
      <LinkedInIcon />
    </a>
  </div>
  <p>
    Portfólio inspirado no projeto de{" "}
    <a
      href="https://github.com/yujisatojr/react-portfolio-template"
      target="_blank"
      rel="noreferrer"
    >
      Yuji Sato
    </a>{" "}
    e personalizado por <strong>{personalInfo.name}</strong> 💜
  </p>
</footer>

  );
}

export default Footer;