import React, { useState } from "react";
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
  overflow: hidden;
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

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const FormContainer = styled.div`
  animation: ${slideInLeft} 0.8s ease-out;
`;

const Form = styled.form`
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 20px 40px var(--shadow-light);
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  font-family: "Work Sans", sans-serif;
  display: block;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  letter-spacing: 0.01em;
`;

const Input = styled.input`
  font-family: "Nunito Sans", sans-serif;
  width: 100%;
  padding: 1rem 1.25rem;
  border: 2px solid var(--border-color);
  border-radius: 12px;
  font-size: 0.95rem;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  background: var(--bg-primary);
  color: var(--text-primary);
  
  &:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.15), 0 4px 12px var(--shadow-light);
    transform: translateY(-2px);
  }
  
  &::placeholder {
    color: var(--text-tertiary);
    transition: color 0.3s ease;
  }
  
  &:focus::placeholder {
    color: var(--text-secondary);
  }
  
  &:hover {
    border-color: var(--primary);
    opacity: 0.8;
  }
`;

const TextArea = styled.textarea`
  font-family: "Nunito Sans", sans-serif;
  width: 100%;
  padding: 1rem 1.25rem;
  border: 2px solid var(--border-color);
  border-radius: 12px;
  font-size: 0.95rem;
  resize: vertical;
  min-height: 150px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  background: var(--bg-primary);
  color: var(--text-primary);
  
  &:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.15), 0 4px 12px var(--shadow-light);
    transform: translateY(-2px);
  }
  
  &::placeholder {
    color: var(--text-tertiary);
    transition: color 0.3s ease;
  }
  
  &:focus::placeholder {
    color: var(--text-secondary);
  }
  
  &:hover {
    border-color: var(--primary);
    opacity: 0.8;
  }
`;

const buttonPulse = keyframes`
  0%, 100% { box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4); }
  50% { box-shadow: 0 12px 35px rgba(102, 126, 234, 0.6); }
`;

const Button = styled.button`
  width: 100%;
  padding: 1.125rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-size: 200% auto;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.05rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  
  &::before {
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
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
    transition: left 0.7s;
  }
  
  &:hover {
    transform: translateY(-3px) scale(1.02);
    background-position: right center;
    animation: ${buttonPulse} 2s ease-in-out infinite;
  }
  
  &:hover::before {
    width: 400px;
    height: 400px;
  }
  
  &:hover::after {
    left: 100%;
  }
  
  &:active {
    transform: translateY(-1px) scale(0.98);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    animation: none;
  }
`;

const StatusMessage = styled.div`
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 10px;
  text-align: center;
  font-weight: 600;
  animation: ${fadeInUp} 0.3s ease-out;
  
  ${props => props.type === 'success' && `
    background: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
  `}
  
  ${props => props.type === 'error' && `
    background: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
  `}
  
  ${props => props.type === 'loading' && `
    background: #d1ecf1;
    color: #0c5460;
    border: 1px solid #bee5eb;
  `}
`;

const InfoContainer = styled.div`
  animation: ${slideInRight} 0.8s ease-out;
`;

const InfoCard = styled.div`
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 20px 40px var(--shadow-light);
  margin-bottom: 2rem;
`;

const InfoTitle = styled.h3`
  font-family: "Montserrat", sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  letter-spacing: -0.015em;
`;

const InfoIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
`;

const ContactMethod = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  margin-bottom: 1rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 15px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
    transition: left 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  &:hover {
    transform: translateX(15px) scale(1.02);
    box-shadow: 0 8px 25px var(--shadow-medium);
  }
  
  &:hover::before {
    left: 0;
  }
  
  &:active {
    transform: translateX(12px) scale(0.98);
  }
`;

const iconSpin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const MethodIcon = styled.div`
  width: 55px;
  height: 55px;
  border-radius: 50%;
  background: var(--card-bg);
  border: 2px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  font-size: 1.5rem;
  box-shadow: 0 4px 15px var(--shadow-light);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  z-index: 1;
  
  &::before {
    content: '';
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    opacity: 0;
    transition: opacity 0.4s ease;
    z-index: -1;
  }
  
  ${ContactMethod}:hover & {
    transform: scale(1.15) rotate(10deg);
    box-shadow: 0 8px 20px var(--shadow-medium);
    color: var(--secondary);
  }
  
  ${ContactMethod}:hover &::before {
    opacity: 0.3;
    animation: ${iconSpin} 3s linear infinite;
  }
`;

const MethodInfo = styled.div`
  flex: 1;
`;

const MethodLabel = styled.div`
  font-family: "Work Sans", sans-serif;
  font-size: 0.8rem;
  color: var(--text-tertiary);
  font-weight: 500;
  letter-spacing: 0.01em;
  text-transform: uppercase;
`;

const MethodValue = styled.div`
  font-family: "Nunito Sans", sans-serif;
  font-size: 0.95rem;
  color: var(--text-primary);
  font-weight: 600;
  margin-top: 0.2rem;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const SocialLink = styled.a`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #667eea;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
    background: #667eea;
    color: white;
  }
  
  svg {
    width: 24px;
    height: 24px;
  }
`;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "loading", message: "Sending your message..." });
    
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      
      if (res.ok) {
        setStatus({ type: "success", message: "Message sent successfully! I'll get back to you soon." });
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus({ type: "error", message: data.error || "Failed to send message. Please try again." });
      }
    } catch (error) {
      setStatus({ type: "error", message: "Network error. Please check your connection and try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section id="contact">
      <Container>
        <Header>
          <Title>Get In Touch</Title>
          <Subtitle>Have a project in mind? Let's work together!</Subtitle>
        </Header>
        
        <ContentGrid>
          <FormContainer>
            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="name">Your Name</Label>
                <Input 
                  id="name"
                  name="name" 
                  type="text"
                  placeholder="John Doe" 
                  value={form.name} 
                  onChange={handleChange} 
                  required 
                />
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="email">Your Email</Label>
                <Input 
                  id="email"
                  name="email" 
                  type="email" 
                  placeholder="john@example.com" 
                  value={form.email} 
                  onChange={handleChange} 
                  required 
                />
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="message">Your Message</Label>
                <TextArea 
                  id="message"
                  name="message" 
                  placeholder="Tell me about your project or just say hi!" 
                  value={form.message} 
                  onChange={handleChange} 
                  required 
                />
              </FormGroup>
              
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
              
              {status.message && (
                <StatusMessage type={status.type}>
                  {status.message}
                </StatusMessage>
              )}
            </Form>
          </FormContainer>
          
          <InfoContainer>
            <InfoCard>
              <InfoTitle>
                <InfoIcon>📧</InfoIcon>
                Contact Information
              </InfoTitle>
              
              <ContactMethod onClick={() => window.location.href = 'mailto:pranav@example.com'}>
                <MethodIcon>✉️</MethodIcon>
                <MethodInfo>
                  <MethodLabel>Email</MethodLabel>
                  <MethodValue>pranavagalgave4011@gmail.com</MethodValue>
                </MethodInfo>
              </ContactMethod>
              
              <ContactMethod onClick={() => window.open('https://www.linkedin.com/in/pranav-agalgave-b64388296/', '_blank')}>
                <MethodIcon>💼</MethodIcon>
                <MethodInfo>
                  <MethodLabel>LinkedIn</MethodLabel>
                  <MethodValue>Pranav Agalgave</MethodValue>
                </MethodInfo>
              </ContactMethod>
              
              <ContactMethod onClick={() => window.open('https://github.com/PranavHGI', '_blank')}>
                <MethodIcon>💻</MethodIcon>
                <MethodInfo>
                  <MethodLabel>GitHub</MethodLabel>
                  <MethodValue>@PranavHGI</MethodValue>
                </MethodInfo>
              </ContactMethod>
              
              <ContactMethod>
                <MethodIcon>📍</MethodIcon>
                <MethodInfo>
                  <MethodLabel>Location</MethodLabel>
                  <MethodValue>India</MethodValue>
                </MethodInfo>
              </ContactMethod>
            </InfoCard>
            
            <InfoCard>
              <InfoTitle>
                <InfoIcon>🌐</InfoIcon>
                Connect With Me
              </InfoTitle>
              <SocialLinks>
                <SocialLink href="https://github.com/PranavHGI" target="_blank" rel="noopener noreferrer" title="GitHub">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </SocialLink>
                <SocialLink href="https://www.linkedin.com/in/pranav-agalgave-b64388296/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </SocialLink>
                <SocialLink href="https://leetcode.com/u/Pranav4011/" target="_blank" rel="noopener noreferrer" title="LeetCode">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.801 4.801a1.374 1.374 0 0 0 1.942 0l4.801-4.801a5.938 5.938 0 0 0 1.271-1.818 5.83 5.83 0 0 0 .349-1.017 5.527 5.527 0 0 0 .062-2.362 5.35 5.35 0 0 0-.125-.513 5.266 5.266 0 0 0-1.209-2.104L16.884 6.226l-5.406-5.788a1.374 1.374 0 0 0-.961-.438zM8.625 9.75a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25zm6.75 0a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25z"/>
                  </svg>
                </SocialLink>
                <SocialLink href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </SocialLink>
              </SocialLinks>
            </InfoCard>
          </InfoContainer>
        </ContentGrid>
      </Container>
    </Section>
  );
}
