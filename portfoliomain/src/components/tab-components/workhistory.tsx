import React from 'react';
import { Timeline } from '@primereact/ui/timeline';
import { Card } from '@primereact/ui/card';
import './workhistory.css';

interface WorkExperience {
  id: string;
  position: string;
  company: string;
  duration: string;
  description: string;
  icon: string;
  color: string;
}

export default function WorkHistory() {
  const experiences: WorkExperience[] = [
    {
      id: '1',
      position: 'Undergraduate Research Assistant',
      company: 'Oklahoma State University',
      duration: '2026 - Present',
      description: 'Participated in research to formulate course work for a Mathematical foundations AI class and advanced topics for application of Reinforcement Learning.',
      icon: 'pi pi-code',
      color: '#9C27B0'
    },
    {
      id: '2',
      position: 'Robotics Software Engineer Intern',
      company: 'Feather Medical',
      duration: 'March 2026 - August',
      description: 'Developed anatomically accurate model of cervix and crevicular dilation and retraction during labor in Blender,then ported to Unity to create a dynamic Digital Twin of the cervix to allow physicians to make more informed decisions on the state of patient in labor.',
      icon: 'pi pi-graduation-cap',
      color: '#673AB7'
    },
    {
      id: '3',
      position: 'Software Engineer Intern',
      company: 'American Fidelity',
      duration: '2025 - Present',
      description: 'Developed a full stack dynamic internal code snippets web application that increased developer productivity and improved software workflow throughout fifteen total agile software development and testing teams.',
      icon: 'pi pi-briefcase',
      color: '#FF9800'
    },
    {
      id: '4',
      position: 'Robotics Lead/Officer',
      company: 'IEEE',
      duration: 'Mar 2026 - Present',
      description: 'Manage and lead robotics initiatives and projects. Expertise in Project Management, Internet of Things (IoT), and advanced robotics systems.',
      icon: 'pi pi-cog',
      color: '#2196F3'
    },
    {
      id: '5',
      position: 'Club Manager',
      company: 'Mercury Robotics',
      duration: 'Sep 2025 - Feb 2026',
      description: 'Managed club operations and activities for Mercury Robotics. Led team coordination and contributed to robotics software development using Back-End Web Development and C++.',
      icon: 'pi pi-users',
      color: '#FF5722'
    },

  ];

  return (
    <div className="work-history-container">
      <h2>Work History</h2>
      <Timeline.Root>
        {experiences.map((exp) => (
          <Timeline.Event key={exp.id}>
            <Timeline.Marker>
              <span className="flex w-2rem h-2rem align-items-center justify-content-center text-white border-circle z-1 shadow-1" style={{ backgroundColor: exp.color }}>
                <i className={exp.icon}></i>
              </span>
            </Timeline.Marker>
            <Timeline.Separator />
            <Timeline.Content>
              <Card.Root>
                <Card.Header>
                  <Card.Title>{exp.position}</Card.Title>
                  <Card.Subtitle>{exp.company}</Card.Subtitle>
                </Card.Header>
                <Card.Body>
                  <p className="work-duration"><strong>{exp.duration}</strong></p>
                  <p>{exp.description}</p>
                </Card.Body>
              </Card.Root>
            </Timeline.Content>
          </Timeline.Event>
        ))}
      </Timeline.Root>
    </div>
  );
}
