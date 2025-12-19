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
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23dots)"/></svg>');
    opacity: 0.3;
  }
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 1;
  
  @media (max-width: 768px) {
    padding: 0 1.25rem;
  }
`;

const Title = styled.h2`
  font-family: "Montserrat", sans-serif;
  font-size: 2.25rem;
  font-weight: 700;
  margin-bottom: 3rem;
  text-align: center;
  color: white;
  animation: ${fadeInUp} 0.8s ease-out;
  letter-spacing: -0.02em;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
`;

const Card = styled.div`
  background: var(--card-bg);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 20px 40px var(--shadow-medium);
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  animation: ${slideInLeft} 0.8s ease-out;
  animation-delay: ${props => props.delay || 0}s;
  animation-fill-mode: both;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
    opacity: 0;
    transition: opacity 0.5s ease, transform 0.5s ease;
    transform: scale(0);
  }
  
  &:hover {
    transform: translateY(-15px) scale(1.03);
    box-shadow: 0 35px 70px var(--shadow-heavy);
  }
  
  &:hover::before {
    opacity: 1;
    transform: scale(1);
  }
  
  &:nth-child(even) {
    animation: ${slideInRight} 0.8s ease-out;
    animation-delay: ${props => props.delay || 0}s;
    animation-fill-mode: both;
  }
`;

const Category = styled.h3`
  font-family: "Montserrat", sans-serif;
  color: var(--primary);
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  letter-spacing: -0.015em;
`;

const rotate360 = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const Icon = styled.div`
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
  animation: ${pulse} 2s ease-in-out infinite;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 15px var(--shadow-medium);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    opacity: 0;
    transition: opacity 0.4s ease;
    z-index: -1;
    animation: ${rotate360} 3s linear infinite;
  }
  
  ${Card}:hover & {
    transform: scale(1.2) rotate(360deg);
    box-shadow: 0 8px 25px var(--shadow-heavy);
  }
  
  ${Card}:hover &::before {
    opacity: 0.5;
  }
`;

const SkillsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const SkillItem = styled.li`
  font-family: "Nunito Sans", sans-serif;
  padding: 0.8rem 0;
  border-bottom: 1px solid var(--border-color);
  color: var(--text-secondary);
  font-weight: 500;
  font-size: 0.95rem;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  cursor: pointer;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    color: var(--primary);
    transform: translateX(15px);
    padding-left: 10px;
  }
  
  &::before {
    content: '▸';
    color: var(--primary);
    font-weight: bold;
    margin-right: 0.5rem;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    display: inline-block;
  }
  
  &:hover::before {
    transform: scale(1.3) translateX(5px);
    color: var(--secondary);
  }
  
  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
    transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  &:hover::after {
    width: 100%;
  }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: var(--border-color);
  border-radius: 10px;
  overflow: hidden;
  margin-top: 0.5rem;
`;

const progressAnimation = keyframes`
  from { width: 0%; }
  to { width: var(--target-width); }
`;

const shimmerProgress = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(
    90deg,
    var(--primary) 0%,
    var(--secondary) 50%,
    var(--primary) 100%
  );
  background-size: 200% 100%;
  border-radius: 10px;
  width: ${props => props.width || 0}%;
  --target-width: ${props => props.width || 0}%;
  animation: 
    ${progressAnimation} 1.5s cubic-bezier(0.4, 0, 0.2, 1) 0.5s both,
    ${shimmerProgress} 3s linear infinite;
  position: relative;
  overflow: hidden;
  box-shadow: 0 2px 10px var(--shadow-medium);
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(255, 255, 255, 0.4) 50%,
      transparent 100%
    );
    animation: ${shimmerProgress} 2s linear infinite;
  }
  
  ${Card}:hover & {
    box-shadow: 0 4px 15px var(--shadow-heavy);
  }
`;

const SkillWithProgress = styled.div`
  margin-bottom: 1rem;
`;

const SkillName = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const SkillLabel = styled.span`
  font-family: "Work Sans", sans-serif;
  font-weight: 600;
  color: var(--text-primary);
  font-size: 0.95rem;
  letter-spacing: -0.005em;
`;

const SkillPercentage = styled.span`
  font-family: "Montserrat", sans-serif;
  font-size: 0.85rem;
  color: var(--primary);
  font-weight: 700;
  letter-spacing: 0.01em;
`;

export default function Skills() {
  const skills = [
    { 
      category: "Programming Languages", 
      icon: "💻",
      items: [
        { name: "C", level: 90 },
        { name: "C++", level: 85 },
        { name: "Python", level: 80 }
       
      ]
    },
    { 
      category: "Web Development", 
      icon: "🌐",
      items: [
        { name: "React", level: 75 },
        { name: "CSS", level: 80 },
        { name: "HTML", level: 90 },
        { name: "Tailwind CSS", level: 80 },
        { name: "JavaScript", level: 80 },
      ]
    },
    { 
      category: "Databases", 
      icon: "🗄️",
      items: [
        { name: "MySQL", level: 80 },
        { name: "MongoDB", level: 70 }
      ]
    },
    { 
      category: "Python & Security", 
      icon: "🛡️",
      items: [
        { name: "Python (Scripting)", level: 85 },
        { name: "Cybersecurity", level: 75 },
        { name: "Networking & Linux", level: 70 },
        { name: "Git & GitHub", level: 80 }
      ]
    },
  ];

  return (
    <Section id="skills">
      <Container>
        <Title>Skills & Expertise</Title>
        <Grid>
          {skills.map((skill, index) => (
            <Card key={index} delay={index * 0.2}>
              <Category>
                <Icon>{skill.icon}</Icon>
                {skill.category}
              </Category>
              <SkillsList>
                {skill.items.map((item, itemIndex) => (
                  <SkillWithProgress key={itemIndex}>
                    <SkillName>
                      <SkillLabel>{item.name}</SkillLabel>
                      <SkillPercentage>{item.level}%</SkillPercentage>
                    </SkillName>
                    <ProgressBar>
                      <ProgressFill width={item.level} />
                    </ProgressBar>
                  </SkillWithProgress>
                ))}
              </SkillsList>
            </Card>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
