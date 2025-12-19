import React from "react";
import styled, { keyframes } from "styled-components";

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideInLeft = keyframes`
  from { opacity: 0; transform: translateX(-50px); }
  to { opacity: 1; transform: translateX(0); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(50px); }
  to { opacity: 1; transform: translateX(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const Section = styled.section`
  padding: 6rem 0;
  background: var(--bg-primary);
  position: relative;
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 6rem;
  align-items: center;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
    padding: 0 1.25rem;
  }
`;

const TextContent = styled.div`
  animation: ${slideInLeft} 0.8s ease-out;
`;

const Title = styled.h2`
  font-family: "Montserrat", sans-serif;
  font-size: 2.25rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: var(--text-primary);
  position: relative;
  letter-spacing: -0.02em;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 60px;
    height: 4px;
    background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
    border-radius: 2px;
  }
`;

const Description = styled.p`
  font-family: "Nunito Sans", sans-serif;
  font-size: 1rem;
  color: var(--text-tertiary);
  line-height: 1.7;
  margin-bottom: 2rem;
  font-weight: 400;
  letter-spacing: -0.005em;
`;

const HighlightText = styled.span`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 600;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-top: 2rem;
`;

const countUp = keyframes`
  from { opacity: 0; transform: translateY(20px) scale(0.8); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const StatCard = styled.div`
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  padding: 1.75rem;
  border-radius: 18px;
  text-align: center;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  animation: ${fadeInUp} 0.8s ease-out;
  animation-delay: ${props => props.delay || 0}s;
  animation-fill-mode: both;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 4px 15px var(--shadow-light);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
    opacity: 0;
    transition: opacity 0.5s ease;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%);
    opacity: 0;
    transition: all 0.6s ease;
    transform: scale(0);
  }
  
  &:hover {
    transform: translateY(-10px) scale(1.05);
    box-shadow: 0 20px 40px var(--shadow-medium);
  }
  
  &:hover::before {
    opacity: 1;
  }
  
  &:hover::after {
    opacity: 1;
    transform: scale(1);
  }
`;

const StatNumber = styled.div`
  font-family: "Montserrat", sans-serif;
  font-size: 2.25rem;
  font-weight: 800;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
  animation: ${countUp} 0.6s ease-out;
  animation-delay: ${props => props.delay || 0}s;
  animation-fill-mode: both;
  position: relative;
  z-index: 1;
  transition: transform 0.3s ease;
  letter-spacing: -0.02em;
  
  ${StatCard}:hover & {
    transform: scale(1.15);
  }
`;

const StatLabel = styled.div`
  font-family: "Work Sans", sans-serif;
  font-size: 0.85rem;
  color: var(--text-secondary);
  font-weight: 500;
  letter-spacing: 0.01em;
`;

const VisualContent = styled.div`
  animation: ${slideInRight} 0.8s ease-out;
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
`;

const PlaceholderImage = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 4rem;
  font-weight: bold;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" stroke-width="0.5" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
    opacity: 0.3;
  }
`;

const FloatingElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
`;

const FloatingElement = styled.div`
  position: absolute;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: #667eea;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  animation: ${pulse} 2s ease-in-out infinite;
`;

const Element1 = styled(FloatingElement)`
  width: 60px;
  height: 60px;
  top: 20px;
  right: 20px;
  animation-delay: 0s;
`;

const Element2 = styled(FloatingElement)`
  width: 80px;
  height: 80px;
  bottom: 30px;
  left: 30px;
  animation-delay: 1s;
`;

const Element3 = styled(FloatingElement)`
  width: 50px;
  height: 50px;
  top: 50%;
  left: -20px;
  animation-delay: 2s;
`;

// Animated tech image bubbles
const Bubble = styled.img`
  position: absolute;
  width: ${props => props.size || 44}px;
  height: ${props => props.size || 44}px;
  border-radius: 50%;
  background: white;
  padding: 8px;
  box-shadow: 0 12px 30px rgba(0,0,0,0.12);
  animation: ${pulse} 2.8s ease-in-out infinite, ${slideInLeft} 1s ease-out;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    transform: scale(1.4) rotate(360deg);
    box-shadow: 0 20px 50px rgba(102, 126, 234, 0.4);
    z-index: 10;
  }
`;

const CertificationsSection = styled.div`
  margin-top: 2rem;
  padding: 2rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 15px;
  animation: ${fadeInUp} 0.8s ease-out 0.4s both;
  box-shadow: 0 4px 15px var(--shadow-light);
`;

const CertificationsTitle = styled.h3`
  font-family: "Montserrat", sans-serif;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
  letter-spacing: -0.015em;
`;

const CertificationList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const CertificationItem = styled.li`
  font-family: "Nunito Sans", sans-serif;
  padding: 0.8rem 0;
  border-bottom: 1px solid var(--border-color);
  color: var(--text-secondary);
  font-weight: 400;
  font-size: 0.95rem;
  
  &:last-child {
    border-bottom: none;
  }
  
  a {
    color: var(--primary);
    text-decoration: none;
    font-weight: 600;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

export default function About({ profile }) {
  return (
    <Section id="about">
      <Container>
        <TextContent>
          <Title>About Me</Title>
          <Description>
            Hello! I'm <HighlightText>{profile?.name || "Pranav Agalgave"}</HighlightText>, a passionate Computer
            Engineering student with interests in Python development, Cybersecurity, and IoT. I love turning ideas
            into functional and secure applications. I have worked with React, Node.js, Python,
            and C++, and enjoy building both frontend and backend systems.
          </Description>
          <Description>
            When I'm not coding, I like exploring new technologies, watching cricket (Go Mumbai
            Indians 🏏), and learning about practical security tooling and network defense.
          </Description>
          
          <StatsContainer>
            <StatCard delay={0.2}>
              <StatNumber>2 months</StatNumber>
              <StatLabel>Experience</StatLabel>
            </StatCard>
            <StatCard delay={0.4}>
              <StatNumber>3+</StatNumber>
              <StatLabel>Programming Languages</StatLabel>
            </StatCard>
            <StatCard delay={0.6}>
              <StatNumber>6+</StatNumber>
              <StatLabel>Projects Completed</StatLabel>
            </StatCard>
            <StatCard delay={0.8}>
              <StatNumber>3+</StatNumber>
              <StatLabel>Certifications</StatLabel>
            </StatCard>
          </StatsContainer>
          
          {Array.isArray(profile?.certifications) && profile.certifications.length > 0 && (
            <CertificationsSection>
              <CertificationsTitle>Certifications</CertificationsTitle>
              <CertificationList>
                {profile.certifications.map((cert, i) => (
                  <CertificationItem key={i}>
                    {cert.provider ? `${cert.provider} — ` : ''}
                    {cert.name}
                    {cert.url && (
                      <>
                        {" "}
                        <a href={cert.url} target="_blank" rel="noreferrer">(view certificate)</a>
                      </>
                    )}
                  </CertificationItem>
                ))}
              </CertificationList>
            </CertificationsSection>
          )}
        </TextContent>
        
        <VisualContent>
          <ImageContainer>
            <PlaceholderImage>
              PA
              <FloatingElements>
                <Element1>IoT</Element1>
                <Element2>AI</Element2>
                <Element3>C++</Element3>
              </FloatingElements>
            </PlaceholderImage>
            {/* Special animated images */}
            <Bubble
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
              alt="Python"
              size={56}
              style={{ top: '-14px', left: '50%', transform: 'translateX(-50%)', animationDelay: '0s' }}
            />
            <Bubble
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg"
              alt="Linux"
              size={50}
              style={{ bottom: '-14px', right: '8%', animationDelay: '0.6s' }}
            />
            <Bubble
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
              alt="JavaScript"
              size={48}
              style={{ top: '18%', right: '-14px', animationDelay: '1.2s' }}
            />
            <Bubble
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg"
              alt="Arduino"
              size={48}
              style={{ bottom: '16%', left: '-14px', animationDelay: '0.3s' }}
            />
          </ImageContainer>
        </VisualContent>
      </Container>
    </Section>
  );
}
