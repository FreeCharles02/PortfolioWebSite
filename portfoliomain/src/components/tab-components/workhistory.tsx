import React from 'react';
import { Timeline } from 'primereact/timeline'
interface WorkExperience {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string;
}

const WorkHistory: React.FC = () => {
  const workExperiences: WorkExperience[] = [
    // Add work experiences here
  ];

  return (
    <div className="work-history">
      <h2>Work History</h2>
      <div className="work-list">
        {workExperiences.map((experience) => (
          <div key={experience.id} className="work-item">
            <h3>{experience.position}</h3>
            <p className="company">{experience.company}</p>
            <p className="duration">{experience.duration}</p>
            <p className="description">{experience.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkHistory;
