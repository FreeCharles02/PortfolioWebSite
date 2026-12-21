import { useState } from 'react';
import './resume.css';

const Resume = () => {
  const [selectedResume, setSelectedResume] = useState<'resume1' | 'resume2'>('resume1');

  const resumes = {
    resume1: {
      name: 'Resume 1',
      path: '/resume1.pdf'
    },
    resume2: {
      name: 'Resume 2',
      path: '/resume2.pdf'
    }
  };

  return (
    <div className="resume-container">
      <div className="resume-controls">
        <button
          className={`resume-button ${selectedResume === 'resume1' ? 'active' : ''}`}
          onClick={() => setSelectedResume('resume1')}
        >
          {resumes.resume1.name}
        </button>
        <button
          className={`resume-button ${selectedResume === 'resume2' ? 'active' : ''}`}
          onClick={() => setSelectedResume('resume2')}
        >
          {resumes.resume2.name}
        </button>
      </div>

      <div className="resume-viewer">
        <iframe
          src={resumes[selectedResume].path}
          title={resumes[selectedResume].name}
          width="100%"
          height="600px"
          style={{ border: 'none' }}
        />
      </div>
    </div>
  );
};

export default Resume;