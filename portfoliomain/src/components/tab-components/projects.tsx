import ProjectCard from "./misc/projectcard"
import photonflight from "../../assets/PhotonFlight-20s.mp4"
import photonflightui from "../../assets/PhotonUI10.mp4"
import stormComp from "../../assets/StormComp.mp4"
import bmo from "../../assets/bmo.jpg"
import mangakure from "../../assets/mangakure.jpg"
import tutorhub from "../../assets/TutorHub.mp4"
import stormComp2 from "../../assets/StormComp2.mp4"
import podium from "../../assets/podium.png"
const Projects = () => {
    const githubLink = "https://github.com/FreeCharles02"
const projectdata = [
    {
        videoSrc: photonflight, 
        videoClassName: "drone-video",
        name: "PhotonFlight - Drone Controls", 
        description: "DroneControls is a ROS 2 workspace for collecting flight sensor data, recording RPLiDAR scans, and converting recorded 2D LiDAR flights into a 3D point cloud. The project combines LiDAR, IMU, GPS, camera, internet-status, servo, and PX4/MAVROS-related nodes into a single workspace for drone research and flight testing.",
        githubLink: githubLink,
        repoLink: "https://github.com/PhotonFlightTeam/DroneControls",
        tags: ["ROS2", "SBC", "Sensor Fusion", "Aviation", "C++", "Python"]
    },
    {
        videoSrc: photonflightui,
        name: "PhotonFlight - UI",
        description: "Electron desktop app that connects to a Java gRPC backend to monitor and control the PhotonFlight LiDAR drone in real time, including live point-cloud streaming over a secure Tailscale link.",
        githubLink: githubLink,
        repoLink: "https://github.com/PhotonFlightTeam/PhotonFlight_Electron",
        tags: ["Electron", "React", "Typescript", "FastAPI", "gRPC", "Java", "Postgres"]
    },

    {
        videoSrc: stormComp,
        name: "Remote-Controlled Hail-Response Vehicle (STORM)",
        description: "Lead and assisted in programming a tel-operated robot to navigate a disaster relief scenario involving hailstorm",
        githubLink: githubLink,
        repoLink: "https://github.com/FreeCharles02/Robot-Controller",
        tags: ["Python", "C++", "Kinematics", "Sockets"]
    },

    {
       imageSrc: bmo,
       name: "BMO",
       description: "Recreated BMO in adventure time by training a local LLM to pipe responses to a voice model to respond to user transcribed voice prompts",
       githubLink: githubLink,
       repoLink: "https://github.com/FreeCharles02/BMO",
       tags: ["Python", "Transformers", "LLM", "CAD"]
    },

    {
        imageSrc: mangakure,
        name: "MangaKure",
        description: "Online database and marketplace dedicated to the exchange and community surrounding Japanese graphic novels.",
        githubLink: githubLink,
        repoLink: "https://github.com/FreeCharles02/Mangakure",
        tags: ["MongoDB", "Nextjs", "Authjs", "Javascript"]
    }, 

    {
        videoSrc: tutorhub,
        name: "TutorHub",
        description: "Tutorhub is a web based solution to help people connect with local tutors in their area and allows for tutors to sell their services. HackOKState submission: ranked 5th!",
        githubLink: githubLink,
        repoLink: "https://github.com/FreeCharles02/TutorHubOkstate",
        tags: ["Springboot", "Java", "Vite", "ReactJS", "MSSQL"]  
    },

    {
        videoSrc: stormComp2,
        name: "Autonomous Battery-Retrieval Robot (STORM)",
        description: "Autonomous tele-operated robot utilizing computer vision and apriltags to address power outage and flash flood scenario for STORM 2026 Submission",
        githubLink: githubLink,
        repoLink: "https://github.com/FreeCharles02/distance_for_apriltags",
        tags: ["Autonmous", "AprilTags", "Computer Vision", "Yolo"]
    },

    {
        imageSrc: podium,
        name: "Self-Driving Podium",
        description: "Self-Driving Speaking Podium follows around the user allowing for convince in transportation and speech on a swerve drive train, ROS2 system powered by Rust", 
        githubLink: githubLink, 
        repoLink: "#",
        tags: ["Rust", "CAN", "ESP32"]
    }

]
    return(
        <div className="projects-container">
            <div className="projects-hero">
                <h1 className="hero-title">Projects</h1>
                <p className="hero-subtitle">Featured Work & Notable Contributions</p>
            </div>
            <div className="row d-flex">
            {projectdata.map((data, i) => (
                <div className="col-3 col-lg-4 col-md-6 col-sm-12 col-12 mt-3" key={i}>
                    <ProjectCard {...data}/>
                </div>
            ))}
            </div>
        </div>
    )
}

export default Projects 