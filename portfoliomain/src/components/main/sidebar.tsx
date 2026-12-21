import { Card } from '@primereact/ui/card'
import { Button } from '@primereact/ui/button'
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaPhone, FaInstagram } from 'react-icons/fa'
import profilePhoto from "../../assets/photoatrehma.jpg"

const SideBar = () => {
    const skills = ['Python', 'TypeScript', 'JavaScript', 'Robotics', 'Full-Stack Development', 'C#', 'ROS2', 'FastAPI', 'AI Integration', 'Electron']
    const topSkills = skills.slice(0, 7)

    const handleDownloadResume = (filename: string) => {
        const link = document.createElement('a')
        link.href = `/resumes/${filename}`
        link.download = filename
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    return(
        <div className="sidebar-wrapper">
            <Card.Root className="sidebar-card">
                {/* Profile Section */}
                <Card.Header className="sidebar-header">
                    <img
                        src={profilePhoto}
                        width={240}
                        height={240}
                        className="profile-photo"
                        alt="Charles Kolb"
                    />
                </Card.Header>
                <Card.Body className="sidebar-body">
                    <Card.Title className="sidebar-title">Charles Kolb</Card.Title>
                    <Card.Content className="sidebar-content">
                        <p className="section-label">Introduction:</p>
                        <p className="intro-text">Hello I'm Charles Kolb welcome to my dev page!</p>
                        <p className="intro-text">Please click on the tabs to explore my work!</p>
                    </Card.Content>

                    {/* Skills Section */}
                    <div className="sidebar-section">
                        <div className="sidebar-section-title">Skills</div>
                        <div className="skills-container">
                            {topSkills.map((skill, index) => (
                                <span key={index} className="skill-badge">{skill}</span>
                            ))}
                        </div>
                    </div>

                    {/* Availability Section */}
                    <div className="sidebar-section">
                        <div className="sidebar-section-title">Status</div>
                        <span className="availability-badge">Actively Seeking</span>
                        <p className="status-text">Open to opportunities and collaborations</p>
                    </div>

                    {/* Contact Section */}
                    <div className="sidebar-section">
                        <div className="sidebar-section-title">Connect</div>
                        <div className="contact-icons">
                            <a href="https://github.com/FreeCharles02" target="_blank" rel="noopener noreferrer" className="contact-icon-link" title="GitHub">
                                <FaGithub />
                            </a>
                            <a href="https://www.linkedin.com/in/charles-kolb-067b98206/" target="_blank" rel="noopener noreferrer" className="contact-icon-link" title="LinkedIn">
                                <FaLinkedin />
                            </a>
                            <a href="https://www.instagram.com/charlesworkshop?cnvx=YjRzMXQ1NTYxaTBn&utm_source=qr" target="_blank" rel="noopener noreferrer" className="contact-icon-link" title="Instagram">
                                <FaInstagram />
                            </a>
                        </div>
                    </div>

                    {/* Contact Section */}
                    <div className="sidebar-section">
                        <div className="sidebar-section-title">Contact</div>
                        <div className="contact-item">
                            <FaEnvelope />
                            <a href="mailto:charleskolb02@gmail.com">charleskolb02@gmail.com</a>
                        </div>
                        <div className="contact-item">
                            <FaPhone />
                            <a href="tel:+19182572138">+1 (918) 257-2138</a>
                        </div>
                    </div>

                    {/* Resume Download Section */}
                    <div className="sidebar-section">
                        <div className="sidebar-section-title">Resume</div>
                        <div className="resume-buttons">
                            <Button
                                className="resume-button"
                                onClick={() => handleDownloadResume('Web-Mobile-Desktop.pdf')}
                            >
                                <FaDownload style={{ marginRight: '0.5rem' }} />
                                Web Resume
                            </Button>
                            <Button
                                className="resume-button"
                                onClick={() => handleDownloadResume('Robotics-Hardware-ControlSystems.pdf')}
                            >
                                <FaDownload style={{ marginRight: '0.5rem' }} />
                                Robotics Resume
                            </Button>
                        </div>
                    </div>
                </Card.Body>
            </Card.Root>
        </div>
    )
}

export default SideBar
