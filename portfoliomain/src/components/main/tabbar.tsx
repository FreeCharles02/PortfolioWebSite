'use client';
import { Tabs, type TabsRootChangeEvent, type TabsRootProps } from '@primereact/ui/tabs';
import * as React from 'react';
import Projects from "../tab-components/projects"
import WorkHistory from "../tab-components/workhistory"
import Resume from '../tab-components/resume';
import AboutMe from '../tab-components/aboutme';
import SkillGraph from '../tab-components/skills';

const TabBar = () => {
    const tabs = [
        {
            id: 'about',
            title: 'About me',
            content: <AboutMe />
        },
        {
            id: 'projects',
            title: 'Projects',
            content: <Projects />
        },
        {
            id: 'workhistory',
            title: 'Work History',
            content: <WorkHistory />
        },
        {
            id: 'resume',
            title: 'Resume',
            content: <Resume />
        },

        {
            id: 'skill-graph',
            title: 'Skills',
            content: <SkillGraph />
        }
    ];

    const [activeTab, setActiveTab] = React.useState<TabsRootProps['value']>('about');

    return (
        <div>
            <Tabs.Root value={activeTab} onValueChange={(e: TabsRootChangeEvent) => setActiveTab(e.value)}>
                <Tabs.List className="w-full responsive-tablist">
                    {tabs.map((tab) => (
                        <Tabs.Tab key={tab.id} value={tab.id}>
                            {tab.title}
                        </Tabs.Tab>
                    ))}
                    <Tabs.Indicator />
                </Tabs.List>
                <Tabs.Panels>
                    {tabs.map((tab) => (
                        <Tabs.Panel key={tab.id} value={tab.id}>
                            <div className="tab-content">
                                {tab.content}
                            </div>
                        </Tabs.Panel>
                    ))}
                </Tabs.Panels>
            </Tabs.Root>
        </div>
    );
};

export default TabBar