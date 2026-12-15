import ProjectCard from "./misc/projectcard"
import photonflight from "../../assets/dronelaptop.jpg"
import photonflightui from "../../assets/uiflight.png"
import storm25 from "../../assets/STORM25.jpg"

const Projects = () => {
    const githubLink = "https://github.com/FreeCharles02"
const projectdata = [
    {
        imageSrc: photonflight, 
        name: "PhotonFlight - Drone Controls", 
        description: "DroneControls is a ROS 2 workspace for collecting flight sensor data, recording RPLiDAR scans, and converting recorded 2D LiDAR flights into a 3D point cloud. The project combines LiDAR, IMU, GPS, camera, internet-status, servo, and PX4/MAVROS-related nodes into a single workspace for drone research and flight testing.",
        githubLink: githubLink,
        repoLink: "https://github.com/PhotonFlightTeam/DroneControls",
    },
    {
        imageSrc: photonflightui,
        name: "PhotonFlight - UI",
        description: "Electron desktop app that connects to a Java gRPC backend to monitor and control the PhotonFlight LiDAR drone in real time, including live point-cloud streaming over a secure Tailscale link.",
        githubLink: githubLink,
        repoLink: "https://github.com/PhotonFlightTeam/PhotonFlight_Electron"
    },

    {
        imageSrc: storm25,
        name: "Storm 2025 Submission",
        description: "Lead and assisted in programming a tel-operated robot to navigate a disaster relief scenario involving hailstorm",
        githubLink: githubLink,
        repoLink: "https://github.com/FreeCharles02/Robot-Controller"
    },
]
    return(
        <div className="row d-flex">
            {projectdata.map((data, i) => (
                <div className="col-3 col-md-4" key={i}>
                    <ProjectCard {...data}/>
                </div>
            ))}
        </div>
    )
}

export default Projects 