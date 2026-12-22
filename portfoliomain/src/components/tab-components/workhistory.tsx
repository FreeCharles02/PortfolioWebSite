import { Timeline } from '@primereact/ui/timeline';
import { Avatar } from '@primereact/ui/avatar';
import osuLogo from '../../assets/oklahoma-state.png';
import ieeelogo from '../../assets/ieee.png';
import featherMedicalLogo from '../../assets/feather-medical.png';
import americanFidelityLogo from '../../assets/american-fidelity.png';
import mercuryRoboticsLogo from '../../assets/mercury-robotics.png';
import raisingcanes from '../../assets/raisingcanes.png'

interface WorkExperience {
  id: string;
  position: string;
  company: string;
  startDate: string;
  endDate: string;
  duration: string;
  description: string;
  icon: string;
  color: string;
  image?: string;
  highlights?: string[];
}

export default function WorkHistory() {
  const experiences: WorkExperience[] = [
    {
      id: '1',
      position: 'Undergraduate Research Assistant',
      company: 'Oklahoma State University',
      startDate: '2026',
      endDate: 'Present',
      duration: '2026 - Present',
      description: 'Participated in research to formulate course work for a Mathematical foundations AI class and advanced topics for application of Reinforcement Learning.',
      icon: 'pi pi-code',
      color: 'bg-blue-500',
      image: osuLogo,
      highlights: ['AI Research', 'Reinforcement Learning', 'Course Development']
    },
    {
      id: '2',
      position: 'Robotics Lead/Officer',
      company: 'IEEE',
      startDate: 'March 2026',
      endDate: 'Present',
      duration: 'March 2026 - Present',
      description: 'Manage and lead robotics initiatives and projects. Expertise in Project Management, Internet of Things (IoT), and advanced robotics systems.',
      icon: 'pi pi-cog',
      color: 'bg-purple-500',
      image: ieeelogo,
      highlights: ['Project Management', 'IoT Systems', 'Team Leadership', 'Robotics']
    },
    {
      id: '3',
      position: 'Robotics Software Engineer Intern',
      company: 'Feather Medical',
      startDate: 'March 2026',
      endDate: 'August 2026',
      duration: 'March 2026 - August 2026',
      description: 'Developed anatomically accurate model of cervix and crevicular dilation and retraction during labor in Blender, then ported to Unity to create a dynamic Digital Twin of the cervix to allow physicians to make more informed decisions.',
      icon: 'pi pi-graduation-cap',
      color: 'bg-orange-500',
      image: featherMedicalLogo,
      highlights: ['Blender Modeling', 'Unity Development', 'Digital Twin', 'Medical Visualization']
    },
    {
      id: '4',
      position: 'Software Engineer Intern',
      company: 'American Fidelity',
      startDate: '2025',
      endDate: 'Present',
      duration: '2025 - Present',
      description: 'Developed a full stack dynamic internal code snippets web application that increased developer productivity and improved software workflow throughout fifteen total agile software development and testing teams.',
      icon: 'pi pi-briefcase',
      color: 'bg-blue-500',
      image: americanFidelityLogo,
      highlights: ['Full Stack Development', 'Productivity Tools', 'Agile Teams', 'Web Application']
    },
    {
      id: '5',
      position: 'Club Manager',
      company: 'Mercury Robotics',
      startDate: 'September 2025',
      endDate: 'February 2026',
      duration: 'September 2025 - February 2026',
      description: 'Managed club operations and activities for Mercury Robotics. Led team coordination and contributed to robotics software development using Back-End Web Development and C++.',
      icon: 'pi pi-users',
      color: 'bg-red-500',
      image: mercuryRoboticsLogo,
      highlights: ['Club Operations', 'C++ Development', 'Back-End Development', 'Team Coordination']
    },

    {
      id: '6',
      position: 'Restaurant Zone Manager', 
      company: 'Raising Canes',
      startDate: 'December 2020',
      endDate: 'December 2025', 
      duration: 'December 2020 - December 2025',
      description: 'Demonstrated leadership and operational management in a high-volume food service environment. Oversaw crew training, quality control, and adherence to company standards. Managed customer interactions, resolved service issues, and maintained inventory and scheduling responsibilities. Developed strong problem-solving skills and the ability to work effectively under pressure while maintaining service excellence.',
      icon: 'pi pi-users',
      color: 'bg-red-500',
      image: raisingcanes, 
      highlights: ['Leadership', 'Communication', 'Customer Service', 'Management', 'Organizational Leadership']

    } 
  ];

  return (
    <div className="work-history-container">
      <div className="work-history-hero">
        <h1 className="hero-title">Work History</h1>
        <p className="hero-subtitle">Professional Experience & Achievements</p>
      </div>
      <Timeline.Root align="alternate" className="w-full @container">
        {experiences.map((exp, index) => (
          <Timeline.Event key={exp.id} className="mt-4 @max-[480px]:flex-row!">
            <Timeline.Opposite className="@max-[480px]:hidden">
              <div className={index % 2 === 0 ? 'text-right' : 'text-left'}>
                <div className="font-medium text-surface-700 dark:text-surface-200">{exp.startDate}</div>
                <div className="text-sm text-surface-500 dark:text-surface-400">to {exp.endDate}</div>
              </div>
            </Timeline.Opposite>
            <Timeline.Separator>
              <>
                <span className={`flex items-center justify-center w-12 h-12 rounded-full ${exp.color} text-white shadow-lg`}>
                  <i className={`${exp.icon} text-lg`} />
                </span>

                {index !== experiences.length - 1 && <Timeline.Connector className="bg-surface-300 dark:bg-surface-600" />}
              </>
            </Timeline.Separator>
            <Timeline.Content className="@max-[480px]:text-left!">
              <div className="p-5 rounded-xl bg-surface-0 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 shadow-sm mt-2">
                <div className="hidden @max-[480px]:block mb-2 text-sm text-surface-500 dark:text-surface-400">
                  {exp.startDate} to {exp.endDate}
                </div>
                <div className="flex items-center gap-3 mb-3">
                  {exp.image ? (
                    <img
                      src={exp.image}
                      alt={exp.company}
                      className="w-10 h-10 rounded-full object-cover bg-primary/10"
                    />
                  ) : (
                    <Avatar.Root shape="circle" size="normal" className="bg-primary/10 text-primary font-semibold">
                      <Avatar.Fallback>{exp.company.split(' ')[0][0]}{exp.company.split(' ')[1]?.[0] || ''}</Avatar.Fallback>
                    </Avatar.Root>
                  )}
                  <div>
                    <div className="font-bold text-surface-900 dark:text-surface-0">{exp.position}</div>
                    <div className="text-sm text-surface-600 dark:text-surface-400">{exp.company}</div>
                  </div>
                </div>
                <p className="text-surface-600 dark:text-surface-300 text-sm leading-relaxed mb-3">{exp.description}</p>
                {exp.highlights && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {exp.highlights.map((highlight, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary dark:bg-primary/20 font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Timeline.Content>
          </Timeline.Event>
        ))}
      </Timeline.Root>
    </div>
  );
}
