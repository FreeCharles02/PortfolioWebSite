import { Chart } from 'react-chartjs-2';
import { Card } from '@primereact/ui/card';
import { useEffect, useState } from 'react';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
    RadarController
} from 'chart.js';

ChartJS.register(
    RadarController,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

const SkillGraph = () => {
    const [chartData, setChartData] = useState(null);

    useEffect(() => {
        const data = {
            labels: [
                'Python',
                'TypeScript/JavaScript',
                'React',
                'Full-Stack Development',
                'C# & .NET',
                'FastAPI',
                'Zustand',
                'Redux', 
                'Next.JS',
                'MongoDB / Non-relational DB', 
                'MSSQL',
                'Postgres', 
                'Azure DevOps',
                // Robotics skills, skills above in robotics section should be zero
                'CAD',
                'Tensor Flow', 
                'Pytorch', 
                'Yolo', 
                'Linux', 
                'C++', 
                'ROS2', 
                'Reinforcement Learning',
                'Transformers & RNNs', 
                'Numpy',
                'OpenCV',
                'Jax',
                'CMAKE'
            ],
            datasets: [
                {
                    label: 'Web Development',
                    data: [75, 90, 90, 80, 78, 65, 77, 60, '70', '68', '98', '82', '83', 0, 0, 0, 0 ,0 , 0 ,0, 0 , 0 ,0 , 0 , 0 , 0],
                    borderColor: '#0ea5e9',
                    backgroundColor: 'rgba(14, 165, 233, 0.15)',
                    borderWidth: 2,
                    pointBackgroundColor: '#0ea5e9',
                    pointBorderColor: '#051224',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Robotics & Machine Learning',
                    data: [98, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 25, 55, 75, 65, 95, 78, 75, 66, 78, 78, 66, 55, 80],
                    borderColor: '#8b5cf6',
                    backgroundColor: 'rgba(139, 92, 246, 0.15)',
                    borderWidth: 2,
                    pointBackgroundColor: '#8b5cf6',
                    pointBorderColor: '#051224',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    fill: true,
                    tension: 0.4
                }
            ]
        };
        // @ts-expect-error-Needed to set data for chart 
        setChartData(data);
    }, []);

    const chartOptions = {
        maintainAspectRatio: true,
        responsive: true,
        plugins: {
            legend: {
                labels: {
                    color: '#bae6fd',
                    font: {
                        size: 12,
                        weight: 600
                    }
                }
            }
        },
        scales: {
            r: {
                min: 0,
                max: 100,
                ticks: {
                    stepSize: 20,
                    color: '#94a3b8',
                    font: {
                        size: 11
                    },
                    backdropColor: 'transparent'
                },
                grid: {
                    color: '#1e40af'
                },
                pointLabels: {
                    color: '#bae6fd',
                    font: {
                        size: 12,
                        weight: 600
                    },
                    padding: 15
                }
            }
        }
    };

    return (
        <div className="skills-graph-container">
            <div className="skills-graph-hero">
                <h1 className="hero-title">Skills & Expertise</h1>
                <p className="hero-subtitle">Technical Proficiency Visualization</p>
            </div>

            <Card.Root className="skills-graph-card">
                <Card.Body>
                    {chartData && (
                        <Chart type="radar" data={chartData} options={chartOptions} className="skills-chart" />
                    )}
                </Card.Body>
            </Card.Root>

            <div className="skills-info-section">
                <h2 className="section-title">About My Skills</h2>
                <div className="skills-info-grid">
                    <div className="skill-info-item">
                        <h3 className="skill-info-title">Core Languages</h3>
                        <p className="skill-info-text">
                            Proficient in Python, TypeScript/JavaScript, C#, and C++ for diverse application development
                        </p>
                    </div>
                    <div className="skill-info-item">
                        <h3 className="skill-info-title">Web Development</h3>
                        <p className="skill-info-text">
                            Full-stack expertise with React, Node.js, FastAPI, and .NET for building scalable applications
                        </p>
                    </div>
                    <div className="skill-info-item">
                        <h3 className="skill-info-title">Robotics & AI</h3>
                        <p className="skill-info-text">
                            Specialized in ROS2, control systems, computer vision, and machine learning applications
                        </p>
                    </div>
                    <div className="skill-info-item">
                        <h3 className="skill-info-title">DevOps & Tools</h3>
                        <p className="skill-info-text">
                            Experience with Docker, Git, Azure, and cloud deployment for modern applications
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SkillGraph;