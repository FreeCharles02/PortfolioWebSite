import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { FaDownload } from 'react-icons/fa';

pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

const Resume = () => {
  const [selectedResume, setSelectedResume] = useState<'resume1' | 'resume2'>('resume1');
  const [numPages, setNumPages] = useState<number | null>(null);

  const resumes = {
    resume1: {
      name: 'Web-App Resume',
      path: '/resumes/Web-Mobile-Desktop.pdf',
      filename: 'Web-Mobile-Desktop.pdf'
    },
    resume2: {
      name: 'Robotics and Control Systems Resume',
      path: '/resumes/Robotics-Hardware-ControlSystems.pdf',
      filename: 'Robotics-Hardware-ControlSystems.pdf'
    }
  };

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  const handleDownload = (resumePath: string, filename: string) => {
    const link = document.createElement('a');
    link.href = resumePath;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="resume-container">
      <div className="resume-hero">
        <h1 className="hero-title">Resume</h1>
        <p className="hero-subtitle">Multiple Versions for Different Focus Areas</p>
      </div>
      <div className="resume-controls">
        <button
          className={`resume-button ${selectedResume === 'resume1' ? 'active' : ''}`}
          onClick={() => setSelectedResume('resume1')}
        >
          {resumes.resume1.name}
        </button>
        <button
          className="resume-button download-button"
          onClick={() => handleDownload(resumes.resume1.path, resumes.resume1.filename)}
          title="Download Web-App Resume"
        >
          <FaDownload /> Download
        </button>
      </div>
      <div className="resume-controls">
        <button
          className={`resume-button ${selectedResume === 'resume2' ? 'active' : ''}`}
          onClick={() => setSelectedResume('resume2')}
        >
          {resumes.resume2.name}
        </button>
        <button
          className="resume-button download-button"
          onClick={() => handleDownload(resumes.resume2.path, resumes.resume2.filename)}
          title="Download Robotics Resume"
        >
          <FaDownload /> Download
        </button>
      </div>

      <div className="resume-viewer">
        <Document
          file={resumes[selectedResume].path}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={<div>Loading PDF...</div>}
          error={<div>Failed to load PDF</div>}
        >
          {numPages && Array.from({ length: numPages }, (_, i) => (
            <Page
              key={`page_${i + 1}`}
              pageNumber={i + 1}
              width={Math.min(800, window.innerWidth - 40)}
            />
          ))}
        </Document>
      </div>
    </div>
  );
};

export default Resume;