import ProjectCard from "./misc/projectcard"
import photonflight from "../../assets/dronelaptop.jpg"

const Projects = () => {
const projectdata = [
    {
        imageSrc: photonflight, 
        name: "PhotonFlight", 
        description: "PhotonFlight",
        githubLink: "https://github.com/FreeCharles02",
        repoLink: "https://github.com/PhotonFlightTeam/DroneControls",
    },
]
    return(
        <div>
            {projectdata.map((data, i) => (
                <ProjectCard {...data} key={i}/> 
            ))}
        </div>
    )
}

export default Projects 