import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>História da Carreira</h1>
        <VerticalTimeline>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid  white' }}
            date="2023"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Início da Jornada em Tecnologia</h3>
            <h4 className="vertical-timeline-element-subtitle">Fortaleza, CE</h4>
            <p>
              Comecei meus estudos na área de tecnologia e criei meu canal no YouTube, onde compartilho conteúdos e experiências relacionadas a programação e desenvolvimento.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2023 – 2025"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Formação em Análise e Desenvolvimento de Sistemas</h3>
            <h4 className="vertical-timeline-element-subtitle">Fortaleza, CE</h4>
            <p>
              Graduação em Análise e Desenvolvimento de Sistemas pela Unifametro. Durante o curso, desenvolvi projetos práticos envolvendo front-end, lógica de programação e fundamentos de banco de dados
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2025 – Presente"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Pós-graduação em Full Stack e DevOps</h3>
            <h4 className="vertical-timeline-element-subtitle">Fortaleza, CE</h4>
            <p>
              Atualmente cursando pós-graduação em Full Stack e DevOps pela Unifametro, com foco em práticas modernas de desenvolvimento, automação e infraestrutura como código
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="2023 – Presente"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Criador de Conteúdo no YouTube</h3>
            <h4 className="vertical-timeline-element-subtitle">Fortaleza, CE</h4>
            <p>
              Produzo vídeos e tutoriais sobre programação e tecnologia, compartilhando conhecimento e incentivando outros desenvolvedores a aprender e evoluir na área.
            </p>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;