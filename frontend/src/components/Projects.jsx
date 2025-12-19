import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideInLeft = keyframes`
  from { opacity: 0; transform: translateX(-50px); }
  to { opacity: 1; transform: translateX(0); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const Section = styled.section`
  padding: 6rem 0;
  background: var(--bg-secondary);
  position: relative;
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  
  @media (max-width: 768px) {
    padding: 0 1.25rem;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 4rem;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const Title = styled.h2`
  font-family: "Montserrat", sans-serif;
  font-size: 2.25rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--text-primary);
  position: relative;
  display: inline-block;
  letter-spacing: -0.02em;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 4px;
    background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
    border-radius: 2px;
  }
`;

const Subtitle = styled.p`
  font-family: "Nunito Sans", sans-serif;
  font-size: 1rem;
  color: var(--text-tertiary);
  margin-top: 1.5rem;
  font-weight: 400;
  letter-spacing: -0.005em;
`;

const FilterButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
`;

const FilterButton = styled.button`
  font-family: "Work Sans", sans-serif;
  padding: 0.7rem 1.5rem;
  border: 2px solid ${props => props.active ? 'var(--primary)' : 'var(--border-color)'};
  background: ${props => props.active ? 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)' : 'var(--card-bg)'};
  color: ${props => props.active ? 'white' : 'var(--text-secondary)'};
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  letter-spacing: 0.01em;
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: ${props => props.active ? 'rgba(255, 255, 255, 0.3)' : 'rgba(102, 126, 234, 0.1)'};
    transform: translate(-50%, -50%);
    transition: width 0.6s, height 0.6s;
  }
  
  &:hover {
    transform: translateY(-3px) scale(1.05);
    border-color: var(--primary);
    background: ${props => props.active ? 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)' : 'var(--bg-secondary)'};
    box-shadow: 0 6px 20px var(--shadow-medium);
  }
  
  &:hover::before {
    width: 300px;
    height: 300px;
  }
  
  &:active {
    transform: translateY(-1px) scale(1.02);
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: var(--card-bg) !important;
  color: var(--text-primary);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px var(--shadow-light);
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  animation: ${slideInLeft} 0.8s ease-out;
  animation-delay: ${props => props.delay || 0}s;
  animation-fill-mode: both;
  border: 1px solid var(--border-color);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
    opacity: 0;
    transition: opacity 0.5s ease;
    pointer-events: none;
  }
  
  &:hover {
    transform: translateY(-15px) scale(1.02);
    box-shadow: 0 25px 60px var(--shadow-medium);
  }
  
  &:hover::before {
    transform: scaleX(1);
  }
  
  &:hover::after {
    opacity: 1;
  }
`;

const ProjectImage = styled.div`
  width: 100%;
  height: 200px;
  background: ${props => props.image ? `url(${props.image})` : 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)'};
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%);
    opacity: 0;
    transition: opacity 0.5s ease;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 100%);
    transition: background 0.5s ease;
  }
  
  ${Card}:hover & {
    transform: scale(1.1);
  }
  
  ${Card}:hover &::before {
    opacity: 1;
  }
  
  ${Card}:hover &::after {
    background: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 100%);
  }
`;

const ProjectIcon = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  opacity: 0.95;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3));
  
  ${Card}:hover & {
    transform: translate(-50%, -50%) scale(1.3) rotate(15deg);
    opacity: 1;
    filter: drop-shadow(0 8px 20px rgba(0, 0, 0, 0.4));
  }
  
  svg {
    width: 4.5rem;
    height: 4.5rem;
    color: white;
    stroke: white;
    fill: white;
    
    /* Geometric styling */
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
`;

// Geometric SVG Icons
const GeometricIcons = {
  traffic: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="9" y="2" width="6" height="20" rx="3" fill="currentColor" opacity="0.1"/>
      <circle cx="12" cy="7" r="2" fill="#ff4444"/>
      <circle cx="12" cy="12" r="2" fill="#ffaa00"/>
      <circle cx="12" cy="17" r="2" fill="#44ff44"/>
      <rect x="9" y="2" width="6" height="20" rx="3" stroke="currentColor" strokeWidth="2" fill="none"/>
    </svg>
  ),
  
  mobile: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" fill="currentColor" opacity="0.1"/>
      <line x1="12" y1="18" x2="12.01" y2="18"/>
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" fill="none"/>
    </svg>
  ),
  
  web: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.1"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <path d="m4.93 4.93 4.24 4.24"/>
      <path d="m14.83 9.17 4.24-4.24"/>
      <path d="m14.83 14.83 4.24 4.24"/>
      <path d="m9.17 14.83-4.24 4.24"/>
      <circle cx="12" cy="12" r="10" fill="none"/>
    </svg>
  ),
  
  iot: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="currentColor" opacity="0.1"/>
      <polyline points="9,22 9,12 15,12 15,22"/>
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>
      <circle cx="12" cy="8" r="1" fill="currentColor"/>
      <circle cx="8" cy="15" r="1" fill="currentColor"/>
      <circle cx="16" cy="15" r="1" fill="currentColor"/>
    </svg>
  ),
  
  ai: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" fill="currentColor" opacity="0.1"/>
      <circle cx="12" cy="12" r="3" fill="currentColor"/>
      <path d="m12 1-8.5 6v10l8.5 6 8.5-6V7z" fill="none"/>
      <path d="M12 9v6"/>
      <path d="M9 12h6"/>
    </svg>
  ),
  
  portfolio: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" fill="currentColor" opacity="0.1"/>
      <line x1="8" y1="21" x2="16" y2="21"/>
      <line x1="12" y1="17" x2="12" y2="21"/>
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" fill="none"/>
      <line x1="6" y1="7" x2="18" y2="7"/>
      <line x1="6" y1="11" x2="14" y2="11"/>
    </svg>
  ),
  
  gemini: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.1"/>
      <path d="M8 12h8"/>
      <path d="M12 8v8"/>
      <circle cx="9" cy="9" r="2" fill="currentColor"/>
      <circle cx="15" cy="15" r="2" fill="currentColor"/>
      <path d="M9 15l6-6"/>
      <circle cx="12" cy="12" r="10" fill="none"/>
    </svg>
  ),
  
  prediction: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" fill="currentColor" opacity="0.1"/>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>
      <polyline points="9,9 12,6 15,9 18,6 21,9"/>
      <circle cx="7" cy="17" r="1" fill="currentColor"/>
      <circle cx="12" cy="14" r="1" fill="currentColor"/>
      <circle cx="17" cy="11" r="1" fill="currentColor"/>
      <path d="M7 17l5-3 5-3"/>
    </svg>
  )
};

const CardContent = styled.div`
  padding: 1.5rem;
`;

const ProjectTitle = styled.h3`
  font-family: "Montserrat", sans-serif;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.8rem;
  transition: color 0.3s ease;
  letter-spacing: -0.015em;
  
  ${Card}:hover & {
    color: var(--primary);
  }
`;

const ProjectDescription = styled.p`
  font-family: "Nunito Sans", sans-serif;
  font-size: 0.95rem;
  color: var(--text-tertiary);
  line-height: 1.6;
  margin-bottom: 1rem;
  font-weight: 400;
  letter-spacing: -0.005em;
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const TechTag = styled.span`
  font-family: "Work Sans", sans-serif;
  padding: 0.4rem 0.8rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  color: var(--primary);
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  letter-spacing: 0.01em;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
    transition: left 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: -1;
  }
  
  &:hover {
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px var(--shadow-medium);
  }
  
  &:hover::before {
    left: 0;
  }
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const ProjectLink = styled.a`
  font-family: "Work Sans", sans-serif;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  color: white;
  text-decoration: none;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.85rem;
  transition: all 0.3s ease;
  letter-spacing: 0.01em;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px var(--shadow-medium);
  }
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

const SecondaryLink = styled(ProjectLink)`
  background: transparent;
  color: var(--primary);
  border: 2px solid var(--primary);
  
  &:hover {
    background: var(--primary);
    color: white;
  }
`;

const EmptyState = styled.div`
  font-family: "Nunito Sans", sans-serif;
  text-align: center;
  padding: 4rem 2rem;
  color: var(--text-tertiary);
  font-size: 1rem;
  grid-column: 1 / -1;
  font-weight: 400;
`;

const LoadingCard = styled(Card)`
  background: linear-gradient(
    90deg,
    var(--bg-secondary) 0%,
    var(--border-color) 50%,
    var(--bg-secondary) 100%
  );
  background-size: 1000px 100%;
  animation: ${shimmer} 2s infinite linear;
  height: 400px;
`;

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch(() => {
        // Fallback projects with more details
        setProjects([
          { 
            id: 1, 
            title: "Smart Traffic light control mangement system", 
            desc: "An advanced AI-powered traffic management system with real-time vehicle detection, counting, and automatic traffic signal optimization. Features a modern web interface with REST API integration.",
            tech: ["Python", "YOLOv4", "Django", "Pillow", "SQlite", "OpenCV" ],
            category: "AI/ML",
            icon: "traffic",
            link: "#",
            github: "#"
          },
          { 
            id: 2, 
            title: "Ice Cream Ordering App", 
            desc: "Cross-platform mobile application for online ice cream ordering with real-time tracking and payment integration.",
            tech: ["Flutter", "Dart", "Firebase", "Stripe"],
            category: "Mobile",
            icon: "mobile",
            link: "#",
            github: "#"
          },
          { 
            id: 3, 
            title: "Portfolio Website", 
            desc: "Modern, responsive portfolio website with dynamic content management and smooth animations.",
            tech: ["React", "Node.js", "MongoDB", "Styled Components"],
            category: "Web",
            icon: "portfolio",
            link: "#",
            github: "#"
          },
          { 
            id: 4, 
            title: "IoT Home Automation", 
            desc: "Smart home system with Arduino-based sensors and mobile app control for lighting, temperature, and security.",
            tech: ["Arduino", "C++", "MQTT", "React Native"],
            category: "IoT",
            icon: "iot",
            link: "#",
            github: "#"
          },
          { 
            id: 5, 
            title: "Gemini Clone", 
            desc: "AI-powered conversational interface clone built with React and REST API integration. Features real-time chat, message history, and responsive design.",
            tech: ["React", "REST API", "JavaScript", "CSS3", "HTML5"],
            category: "Web",
            icon: "gemini",
            link: "#",
            github: "#"
          },
          { 
            id: 6, 
            title: "Gold Price Prediction", 
            desc: "Machine learning application for predicting gold prices using historical data analysis. Features interactive charts and real-time predictions.",
            tech: ["Python", "Prophet", "Streamlit", "Pandas", "Plotly", "Scikit-learn"],
            category: "AI/ML",
            icon: "prediction",
            link: "#",
            github: "#"
          }
        ]);
        setLoading(false);
      });
  }, []);

  const categories = ['all', 'Web', 'Mobile', 'AI/ML', 'IoT'];
  
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <Section id="projects">
      <Container>
        <Header>
          <Title>Featured Projects</Title>
          <Subtitle>A showcase of my recent work and personal projects</Subtitle>
        </Header>
        
        <FilterButtons>
          {categories.map(cat => (
            <FilterButton 
              key={cat}
              active={filter === cat}
              onClick={() => setFilter(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </FilterButton>
          ))}
        </FilterButtons>
        
        <Grid>
          {loading ? (
            <>
              <LoadingCard />
              <LoadingCard />
              <LoadingCard />
            </>
          ) : filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <Card key={project.id} delay={index * 0.1}>
                <ProjectImage image={project.image}>
                  <ProjectIcon>{GeometricIcons[project.icon] || GeometricIcons.portfolio}</ProjectIcon>
                </ProjectImage>
                <CardContent>
                  <ProjectTitle>{project.title}</ProjectTitle>
                  <ProjectDescription>{project.desc}</ProjectDescription>
                  
                  {project.tech && (
                    <TechStack>
                      {project.tech.map((tech, i) => (
                        <TechTag key={i}>{tech}</TechTag>
                      ))}
                    </TechStack>
                  )}
                  
                  <ProjectLinks>
                    {project.link && (
                      <ProjectLink href={project.link} target="_blank" rel="noopener noreferrer">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3m-2 16H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7z"/>
                        </svg>
                        Live Demo
                      </ProjectLink>
                    )}
                    {project.github && (
                      <SecondaryLink href={project.github} target="_blank" rel="noopener noreferrer">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        Code
                      </SecondaryLink>
                    )}
                  </ProjectLinks>
                </CardContent>
              </Card>
            ))
          ) : (
            <EmptyState>No projects found in this category</EmptyState>
          )}
        </Grid>
      </Container>
    </Section>
  );
}
