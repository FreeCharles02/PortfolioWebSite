import { Card } from '@primereact/ui/card'
import { Button } from '@primereact/ui/button'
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
                                <i className="pi pi-github"></i>
                            </a>
                            <a href="https://www.linkedin.com/jobs/" target="_blank" rel="noopener noreferrer" className="contact-icon-link" title="LinkedIn">
                                <i className="pi pi-linkedin"></i>
                            </a>
                            <a href="mailto:charleskolb02@gmail.com" className="contact-icon-link" title="Email">
                                <i className="pi pi-envelope"></i>
                            </a>
                        </div>
                        <div className="contact-links-text">
                            <p className="contact-text-item">
                                <i className="pi pi-github"></i>
                                <a href="https://github.com/FreeCharles02" target="_blank" rel="noopener noreferrer">GitHub</a>
                            </p>
                            <p className="contact-text-item">
                                <i className="pi pi-linkedin"></i>
                                <a href="https://www.linkedin.com/jobs/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                            </p>
                            <p className="contact-text-item">
                                <i className="pi pi-envelope"></i>
                                <a href="mailto:charleskolb02@gmail.com">charleskolb02@gmail.com</a>
                            </p>
                        </div>
                    </div>

                    {/* Resume Download Section */}
                    <div className="sidebar-section">
                        <div className="sidebar-section-title">Resume</div>
                        <div className="resume-buttons">
                            <Button
                                className="resume-button"
                                onClick={() => handleDownloadResume('Web-Mobile-Desktop.pdf')}
                                icon="pi pi-download"
                            >
                                Web Resume
                            </Button>
                            <Button
                                className="resume-button"
                                onClick={() => handleDownloadResume('Robotics-Hardware-ControlSystems.pdf')}
                                icon="pi pi-download"
                            >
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
