import { Card } from '@primereact/ui/card'
import profilePhoto from "../../assets/photoatrehma.jpg"

const SideBar = () => {
    return(
        <div className="sidebar-wrapper">
            <Card.Root className="sidebar-card">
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
                        <p className="intro-text">Please click on the tabs to the left to learn more about me!</p>
                    </Card.Content>
                </Card.Body>
            </Card.Root>
        </div>
    )
}

export default SideBar
