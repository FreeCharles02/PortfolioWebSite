import React from "react"
import { Drawer } from '@primereact/ui/drawer'
import { Bars } from '@primeicons/react/bars';
import { Times } from '@primeicons/react/times';
import { Button } from '@primereact/ui/button';

const SideBar = () => {
    return(
         <div className="flex justify-center">
            <Drawer.Root>
                <Drawer.Trigger as={Button} iconOnly>
                    <Bars />
                </Drawer.Trigger>
                <Drawer.Portal>
                    <Drawer.Backdrop />
                    <Drawer.Popup className="w-full! md:w-80!">
                        <Drawer.Header>
                            <Drawer.Title>Basic Drawer</Drawer.Title>
                            <Drawer.Close as={Button} rounded variant="text" iconOnly>
                                <Times />
                            </Drawer.Close>
                        </Drawer.Header>
                        <Drawer.Content>
                            <p>A slide-in panel from the edge of the screen for contextual content.</p>
                        </Drawer.Content>
                    </Drawer.Popup>
                </Drawer.Portal>
            </Drawer.Root>
        </div>
    )
}

export default SideBar