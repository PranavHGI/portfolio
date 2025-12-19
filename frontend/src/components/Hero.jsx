import React from "react";
import styled, { keyframes } from "styled-components";

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  25% { transform: translateY(-15px) rotate(2deg); }
  50% { transform: translateY(-10px) rotate(-2deg); }
  75% { transform: translateY(-15px) rotate(1deg); }
`;

const fadeInUp = keyframes`
  from { 
    opacity: 0; 
    transform: translateY(40px);
  }
  to { 
    opacity: 1; 
    transform: translateY(0);
  }
`;

const slideInLeft = keyframes`
  from { 
    opacity: 0; 
    transform: translateX(-80px);
  }
  to { 
    opacity: 1; 
    transform: translateX(0);
  }
`;

const slideInRight = keyframes`
  from { 
    opacity: 0; 
    transform: translateX(80px);
  }
  to { 
    opacity: 1; 
    transform: translateX(0);
  }
`;

const pulse = keyframes`
  0%, 100% { 
    transform: scale(1);
    box-shadow: 0 12px 30px rgba(0,0,0,0.12);
  }
  50% { 
    transform: scale(1.08);
    box-shadow: 0 16px 40px rgba(102, 126, 234, 0.25);
  }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
`;

const scaleIn = keyframes`
  from { 
    opacity: 0;
    transform: scale(0.8);
  }
  to { 
    opacity: 1;
    transform: scale(1);
  }
`;

const glow = keyframes`
  0%, 100% { 
    box-shadow: 0 0 20px rgba(102, 126, 234, 0.3);
  }
  50% { 
    box-shadow: 0 0 40px rgba(102, 126, 234, 0.6), 0 0 60px rgba(118, 75, 162, 0.4);
  }
`;

const particleFloat = keyframes`
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(10px, -10px) rotate(90deg); }
  50% { transform: translate(-5px, -20px) rotate(180deg); }
  75% { transform: translate(-10px, -10px) rotate(270deg); }
`;

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 4rem 0;
  background: var(--bg-secondary);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(118, 75, 162, 0.15) 0%, transparent 50%);
    animation: ${pulse} 8s ease-in-out infinite;
  }
  
  &::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background-image: 
      radial-gradient(circle, rgba(102, 126, 234, 0.15) 2px, transparent 2px),
      radial-gradient(circle, rgba(118, 75, 162, 0.1) 1px, transparent 1px);
    background-size: 50px 50px, 30px 30px;
    background-position: 0 0, 25px 25px;
    animation: ${particleFloat} 20s linear infinite;
    opacity: 0.4;
  }
`;

const HeroContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 6rem;
  align-items: center;
  position: relative;
  z-index: 1;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
    padding: 0 1.25rem;
  }
`;

const TextContent = styled.div`
  animation: ${slideInLeft} 1s cubic-bezier(0.4, 0, 0.2, 1);
  
  > * {
    animation: ${fadeInUp} 0.8s ease-out backwards;
  }
  
  > *:nth-child(1) { animation-delay: 0.1s; }
  > *:nth-child(2) { animation-delay: 0.2s; }
  > *:nth-child(3) { animation-delay: 0.3s; }
  > *:nth-child(4) { animation-delay: 0.4s; }
  > *:nth-child(5) { animation-delay: 0.5s; }
`;

const Title = styled.h1`
  font-family: "Montserrat", sans-serif;
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  line-height: 1.15;
  color: var(--text-primary);
  letter-spacing: -0.025em;
  
  @media (max-width: 968px) {
    font-size: 2.75rem;
  }
  
  @media (max-width: 640px) {
    font-size: 2rem;
  }
`;

const GradientText = styled.span`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #667eea 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: inline-block;
  animation: ${shimmer} 3s linear infinite;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover::after {
    opacity: 1;
  }
`;

const Subtitle = styled.p`
  font-family: "Work Sans", sans-serif;
  font-size: 1.25rem;
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: 0.005em;
  
  @media (max-width: 968px) {
    font-size: 1.125rem;
  }
  
  @media (max-width: 640px) {
    font-size: 1rem;
  }
`;

const Description = styled.p`
  font-family: "Nunito Sans", sans-serif;
  font-size: 1rem;
  color: var(--text-tertiary);
  line-height: 1.7;
  margin-bottom: 2.5rem;
  max-width: 600px;
  font-weight: 400;
  letter-spacing: -0.005em;
  
  @media (max-width: 968px) {
    margin-left: auto;
    margin-right: auto;
  }
  
  @media (max-width: 640px) {
    font-size: 0.95rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1.25rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
  
  @media (max-width: 968px) {
    justify-content: center;
  }
`;

const Button = styled.a`
  padding: 1.125rem 2.5rem;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: left 0.6s;
  }
  
  &:hover::before {
    left: 100%;
  }
`;

const PrimaryButton = styled(Button)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-size: 200% auto;
  color: white;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
  position: relative;
  overflow: hidden;
  
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: translate(-50%, -50%);
    transition: width 0.6s, height 0.6s;
  }
  
  &:hover {
    transform: translateY(-4px) scale(1.02);
    box-shadow: 0 12px 35px rgba(102, 126, 234, 0.5);
    background-position: right center;
  }
  
  &:hover::after {
    width: 300px;
    height: 300px;
  }
  
  &:active {
    transform: translateY(-2px) scale(0.98);
  }
`;

const SecondaryButton = styled(Button)`
  background: white;
  color: #667eea;
  border: 2px solid #667eea;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    transition: left 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: -1;
  }
  
  &:hover {
    color: white;
    border-color: #764ba2;
    transform: translateY(-4px) scale(1.02);
    box-shadow: 0 12px 30px rgba(102, 126, 234, 0.3);
  }
  
  &:hover::before {
    left: 0;
  }
  
  &:active {
    transform: translateY(-2px) scale(0.98);
  }
`;

const VisualContent = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  animation: ${slideInRight} 0.8s ease-out;
`;

const AvatarContainer = styled.div`
  position: relative;
  width: 300px;
  height: 300px;
  
  @media (max-width: 768px) {
    width: 250px;
    height: 250px;
  }
`;

const Avatar = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 4rem;
  font-weight: bold;
  box-shadow: 0 20px 60px rgba(102, 126, 234, 0.4);
  animation: ${float} 4s ease-in-out infinite, ${glow} 3s ease-in-out infinite;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(
      45deg,
      transparent 30%,
      rgba(255, 255, 255, 0.1) 50%,
      transparent 70%
    );
    animation: ${rotate} 3s linear infinite;
  }
  
  &:hover {
    animation: ${float} 4s ease-in-out infinite, ${glow} 1.5s ease-in-out infinite;
  }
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
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  animation: ${pulse} 2.5s ease-in-out infinite, ${float} 3s ease-in-out infinite;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    transform: scale(1.2) rotate(10deg);
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    box-shadow: 0 15px 40px rgba(102, 126, 234, 0.4);
  }
`;

const Element1 = styled(FloatingElement)`
  width: 70px;
  height: 70px;
  top: 10px;
  right: 10px;
  animation-delay: 0s;
  font-size: 0.9rem;
`;

const Element2 = styled(FloatingElement)`
  width: 90px;
  height: 90px;
  bottom: 20px;
  left: 20px;
  animation-delay: 1s;
  font-size: 1rem;
`;

const Element3 = styled(FloatingElement)`
  width: 60px;
  height: 60px;
  top: 50%;
  left: -25px;
  animation-delay: 2s;
  font-size: 0.85rem;
`;

const ImageBubble = styled.img`
  position: absolute;
  width: ${props => props.size || 44}px;
  height: ${props => props.size || 44}px;
  border-radius: 50%;
  background: white;
  padding: 8px;
  box-shadow: 0 12px 30px rgba(0,0,0,0.12);
  animation: ${pulse} 2.8s ease-in-out infinite, ${float} 4s ease-in-out infinite;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    transform: scale(1.3) rotate(360deg);
    box-shadow: 0 20px 50px rgba(102, 126, 234, 0.3);
    z-index: 10;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  
  @media (max-width: 968px) {
    justify-content: center;
  }
`;

const SocialLink = styled.a`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #667eea;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.25);
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
  }
  
  &:active {
    transform: translateY(-2px);
  }
  
  svg {
    width: 20px;
    height: 20px;
  }
`;

export default function Hero({ profile }) {
  return (
    <HeroSection>
      <HeroContent>
        <TextContent>
          <Title>
            Hi, I'm <GradientText>{profile?.name?.split(' ')[0] || 'Pranav'}</GradientText>
          </Title>
          <Subtitle>{profile?.title || 'Computer Engineering Student — Python & Cybersecurity'}</Subtitle>
          <Description>
            {profile?.summary || 'Passionate about building with Python, strengthening systems with cybersecurity best practices, and creating practical IoT solutions.'}
          </Description>
          
          <ButtonGroup>
            <PrimaryButton href="#contact">Get In Touch</PrimaryButton>
            <SecondaryButton href="#projects">View My Work</SecondaryButton>
          </ButtonGroup>
          
          <SocialLinks>
            <SocialLink href={profile?.github || 'https://github.com/PranavHGI'} target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </SocialLink>
            <SocialLink href={profile?.linkedin || 'https://www.linkedin.com/in/pranav-agalgave-b64388296/'} target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </SocialLink>
            <SocialLink href={profile?.leetcode || 'https://leetcode.com/u/Pranav4011/'} target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.801 4.801a1.374 1.374 0 0 0 1.942 0l4.801-4.801a5.938 5.938 0 0 0 1.271-1.818 5.83 5.83 0 0 0 .349-1.017 5.527 5.527 0 0 0 .062-2.362 5.35 5.35 0 0 0-.125-.513 5.266 5.266 0 0 0-1.209-2.104L16.884 6.226l-5.406-5.788a1.374 1.374 0 0 0-.961-.438zM8.625 9.75a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25zm6.75 0a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25z"/>
              </svg>
            </SocialLink>
          </SocialLinks>
        </TextContent>
        
        <VisualContent>
          <AvatarContainer>
            <Avatar>PA</Avatar>
            <Element1>IoT</Element1>
            <Element2>Sec</Element2>
            <Element3>C++</Element3>

            {/* Animated tech image bubbles */}
            <ImageBubble
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
              alt="React"
              size={50}
              style={{ top: '-10px', left: '50%', transform: 'translateX(-50%)' }}
            />
            <ImageBubble
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
              alt="Node.js"
              size={48}
              style={{ bottom: '-10px', right: '10%', animationDelay: '0.6s' }}
            />
            <ImageBubble
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
              alt="MongoDB"
              size={44}
              style={{ top: '20%', right: '-12px', animationDelay: '1.2s' }}
            />
            <ImageBubble
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg"
              alt="Arduino"
              size={44}
              style={{ bottom: '18%', left: '-12px', animationDelay: '0.3s' }}
            />
          </AvatarContainer>
        </VisualContent>
      </HeroContent>
    </HeroSection>
  );
}
