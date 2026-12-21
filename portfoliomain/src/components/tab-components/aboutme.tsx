import { Card } from '@primereact/ui/card';
import { Divider } from '@primereact/ui/divider';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'

const AboutMe = () => {
  const skills = [
    { category: 'Languages', items: ['Python', 'C++', 'TypeScript', 'JavaScript', 'Java', 'C#', 'SQL'] },
    { category: 'Web Development', items: ['React', 'Node.js', 'Full Stack Development','REST APIs', '.NET', 'Next.js', 'FastAPI', 'MSSQL', 'Electron', 'PostgresSQL'] },
    { category: 'Robotics & AI', items: ['Reinforcement Learning', 'ROS2', 'IoT Systems', 'Control Systems', 'Computer Vision', 'Sensor Fusion', 'Machine Learning', 'STM32'] },
    { category: 'Tools & Platforms', items: ['Blender', 'Unity', 'Git', 'Docker', 'Azure', 'CAD', 'SolidWorks', 'OnShape', 'KiCad'] }
  ];

  const interests = [
    'Building intelligent systems and AI applications',
    'Robotics and automation',
    'Medical technology and healthcare innovation',
    'Full-stack web development',
    'Team leadership and project management'
  ];

  return (
    <div className="about-me-container">
      {/* Hero Section */}
      <div className="about-me-hero">
        <h1 className="hero-title">About Me</h1>
        <p className="hero-subtitle">Software Engineer & Robotics Enthusiast</p>
      </div>

      {/* Introduction */}
      <Card.Root className="about-me-card intro-card">
        <Card.Body>
          <p className="intro-text">
            I'm a passionate software engineer and roboticist with a strong foundation in full-stack development,
            artificial intelligence, and robotics systems. Currently pursuing my studies at Oklahoma State University
            while actively contributing to cutting-edge research and industry projects.
          </p>
          <p className="intro-text">
            My journey spans from developing medical visualization technologies using Blender and Unity, to creating
            productivity-enhancing web applications, and leading robotics initiatives. I'm driven by the intersection
            of software engineering and real-world problem-solving, with a particular interest in AI applications and
            autonomous systems.
          </p>
        </Card.Body>
      </Card.Root>

      {/* Skills Section */}
      <div className="about-me-section">
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="skills-grid">
          {skills.map((skillGroup, index) => (
            <Card.Root key={index} className="skill-card">
              <Card.Body>
                <h3 className="skill-category">{skillGroup.category}</h3>
                <div className="skill-tags">
                  {skillGroup.items.map((skill, i) => (
                    <span key={i} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </Card.Body>
            </Card.Root>
          ))}
        </div>
      </div>

      <Divider />

      {/* Interests Section */}
      <div className="about-me-section">
        <h2 className="section-title">What I'm Passionate About</h2>
        <div className="interests-container">
          {interests.map((interest, index) => (
            <div key={index} className="interest-item">
              <p>{interest}</p>
            </div>
          ))}
        </div>
      </div>

      <Divider />

      {/* CTA Section */}
      <Card.Root className="about-me-card cta-card">
        <Card.Body>
          <h3 className="cta-title">Let's Connect</h3>
          <p className="cta-text">
            I'm always interested in collaborating on interesting projects, learning new technologies,
            and connecting with like-minded engineers and robotics enthusiasts. Feel free to explore my
            work history and projects to get a better sense of what I've been working on.
          </p>
          <div className="cta-links">
            <a href="https://github.com/FreeCharles02" target="_blank" rel="noopener noreferrer" className="cta-link">
              <FaGithub /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/charles-kolb-067b98206/" target="_blank" rel="noopener noreferrer" className="cta-link">
              <FaLinkedin /> LinkedIn
            </a>
            <a href="https://www.instagram.com/charlesworkshop?cnvx=YjRzMXQ1NTYxaTBn&utm_source=qr" target="_blank" rel="noopener noreferrer" className="cta-link">
              <FaInstagram /> Instagram
            </a>
          </div>
        </Card.Body>
      </Card.Root>
    </div>
  );
};

export default AboutMe;
