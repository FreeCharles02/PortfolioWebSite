import React from "react"
import { Drawer } from '@primereact/ui/drawer'

const SideBar = () => {
    return(
        <Drawer.Root open dismissable={false} trapped={false} blockScroll={false} position="left">
            <Drawer.Portal>
                <Drawer.Popup className="w-full! md:w-80!">
                    <Drawer.Header>
                        <Drawer.Title>Basic Drawer</Drawer.Title>
                    </Drawer.Header>
                    <Drawer.Content>
                        <p>A slide-in panel from the edge of the screen for contextual content.</p>
                    </Drawer.Content>
                </Drawer.Popup>
            </Drawer.Portal>
        </Drawer.Root>
    )
}

export default SideBar
