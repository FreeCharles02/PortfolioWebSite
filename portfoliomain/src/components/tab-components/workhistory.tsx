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
      position: 'Software Developer',
      company: 'Tech Company A',
      duration: '2022 - Present',
      description: 'Working on full-stack web applications and cloud infrastructure.',
      icon: 'pi pi-code',
      color: '#9C27B0'
    },
    {
      id: '2',
      position: 'Junior Developer',
      company: 'Tech Company B',
      duration: '2021 - 2022',
      description: 'Developed web applications and maintained legacy systems.',
      icon: 'pi pi-graduation-cap',
      color: '#673AB7'
    },
    {
      id: '3',
      position: 'Intern',
      company: 'Tech Company C',
      duration: '2020 - 2021',
      description: 'Assisted with front-end development and testing.',
      icon: 'pi pi-briefcase',
      color: '#FF9800'
    }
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
