'use client';
import { Tabs, type TabsRootChangeEvent, type TabsRootProps } from '@primereact/ui/tabs';
import * as React from 'react';

const TabBar = () => {
    const tabs = [
        {
            id: 'about',
            title: 'About me',
            content: ''
        },
        {
            id: 'projects',
            title: 'Projects',
            content: ''
        },
        {
            id: 'workhistory',
            title: 'Work History',
            content: ''
        },
        {
            id: 'resume',
            title: 'Resume',
            content: ''
        }
    ];

    const [activeTab, setActiveTab] = React.useState<TabsRootProps['value']>('about');

    return (
        <div className="navbar-container">
            <Tabs.Root value={activeTab} onValueChange={(e: TabsRootChangeEvent) => setActiveTab(e.value)}>
                <Tabs.List>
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