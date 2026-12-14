import { Drawer } from '@primereact/ui/drawer'
import profilePhoto from '../assets/photoatrehma.jpg'
const SideBar = () => {
    return(
        <Drawer.Root open dismissable={false} trapped={false} blockScroll={false} position="left">
            <Drawer.Portal>
                <Drawer.Popup style={{ width: '40%' }}>
                    <Drawer.Header>
                        <img src={profilePhoto} height={320} />
                        <Drawer.Title>Charles Kolb</Drawer.Title>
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
