import { Chart } from 'react-chartjs-2';
import { Card } from '@primereact/ui/card';
import { useEffect, useState } from 'react';
import { FaExpand, FaTimes } from 'react-icons/fa';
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
    const [webDevData, setWebDevData] = useState(null);
    const [roboticsData, setRoboticsData] = useState(null);
    const [fullscreenChart, setFullscreenChart] = useState<'webdev' | 'robotics' | null>(null);

    useEffect(() => {
        // Web Development Skills
        const webDevChartData = {
            labels: [
                'Python',
                'TypeScript/JavaScript',
                'React',
                'Full-Stack Dev',
                'C# & .NET',
                'FastAPI',
                'Node.js',
                'React',
                'MongoDB',
                'MSSQL',
                'PostgreSQL',
                'Azure DevOps'
            ],
            datasets: [
                {
                    label: 'Web Development',
                    data: [75, 90, 90, 80, 78, 65, 75, 85, 85, 98, 82, 83],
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
                }
            ]
        };

        // Robotics & Machine Learning Skills
        const roboticsChartData = {
            labels: [
                'Python',
                'C++',
                'ROS2',
                'CAD',
                'TensorFlow',
                'PyTorch',
                'YOLO',
                'OpenCV',
                'Linux',
                'Control Systems',
                'Computer Vision',
                'Machine Learning'
            ],
            datasets: [
                {
                    label: 'Robotics & ML',
                    data: [98, 95, 85, 75, 55, 75, 65, 85, 95, 80, 85, 80],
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
        setWebDevData(webDevChartData);
        // @ts-expect-error-Needed to set data for chart
        setRoboticsData(roboticsChartData);
    }, []);

    const chartOptions = {
        maintainAspectRatio: true,
        responsive: true,
        plugins: {
            legend: {
                labels: {
                    color: '#bae6fd',
                    font: {
                        size: window.innerWidth <= 768 ? 14 : 12,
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
                        size: window.innerWidth <= 768 ? 13 : 11
                    },
                    backdropColor: 'transparent'
                },
                grid: {
                    color: '#1e40af'
                },
                pointLabels: {
                    color: '#bae6fd',
                    font: {
                        size: window.innerWidth <= 768 ? 14 : 12,
                        weight: 600
                    },
                    padding: window.innerWidth <= 480 ? 20 : 15
                }
            }
        }
    };

    const ChartCard = ({ title, data, type }: { title: string; data: any; type: 'webdev' | 'robotics' }) => (
        <Card.Root className="skills-graph-card">
            <Card.Header className="chart-header">
                <h3 className="chart-title">{title}</h3>
                <button
                    className="fullscreen-btn"
                    onClick={() => setFullscreenChart(type)}
                    title="View fullscreen"
                >
                    <FaExpand />
                </button>
            </Card.Header>
            <Card.Body>
                {data && (
                    <Chart type="radar" data={data} options={chartOptions} className="skills-chart" />
                )}
            </Card.Body>
        </Card.Root>
    );

    return (
        <div className="skills-graph-container">
            <div className="skills-graph-hero">
                <h1 className="hero-title">Skills & Expertise</h1>
                <p className="hero-subtitle">Technical Proficiency Visualization</p>
            </div>

            <div className="skills-charts-wrapper">
                <ChartCard title="Web Development" data={webDevData} type="webdev" />
                <ChartCard title="Robotics & Machine Learning" data={roboticsData} type="robotics" />
            </div>

            {/* Fullscreen Modal */}
            {fullscreenChart && (
                <div className="chart-fullscreen-overlay" onClick={() => setFullscreenChart(null)}>
                    <div className="chart-fullscreen-modal" onClick={(e) => e.stopPropagation()}>
                        <button
                            className="close-fullscreen-btn"
                            onClick={() => setFullscreenChart(null)}
                        >
                            <FaTimes />
                        </button>
                        <div className="fullscreen-chart-container">
                            {fullscreenChart === 'webdev' && webDevData && (
                                <>
                                    <h2 className="fullscreen-chart-title">Web Development Skills</h2>
                                    <Chart type="radar" data={webDevData} options={chartOptions} />
                                </>
                            )}
                            {fullscreenChart === 'robotics' && roboticsData && (
                                <>
                                    <h2 className="fullscreen-chart-title">Robotics & Machine Learning Skills</h2>
                                    <Chart type="radar" data={roboticsData} options={chartOptions} />
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}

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