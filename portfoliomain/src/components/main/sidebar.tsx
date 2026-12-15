import { Card } from '@primereact/ui/card'
import profilePhoto from "../../assets/photoatrehma.jpg"
const SideBar = () => {
    return(
        <Card.Root className="w-full h-100">
            <Card.Header>
                <img src={profilePhoto} width={240} height={240} className="d-block mx-auto rounded-circle object-fit-cover" alt="Charles Kolb" />
            </Card.Header>
            <Card.Body>
                <div className="row">
                <Card.Title>Charles Kolb</Card.Title>
                </div>
                <div className="row">
                <Card.Content>
                    <p>Introduction:</p>
                    <p>Hello I'm Charles Kolb welcome to my dev page!</p>
                    <p>Please click on the tabs to the left to learn more about me!</p>
                </Card.Content>
                </div>
            </Card.Body>
        </Card.Root>
    )
}

export default SideBar
