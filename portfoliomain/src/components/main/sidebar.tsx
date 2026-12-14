import { Drawer } from '@primereact/ui/drawer'
import profilePhoto from "../../assets/photoatrehma.jpg"
const SideBar = () => {
    return(
        <Drawer.Root open dismissable={false} trapped={false} blockScroll={false} position="left">
            <Drawer.Portal>
                <Drawer.Popup style={{ width: '20%' }}>
                    <Drawer.Header>
                        <img src={profilePhoto} height={320} />
                        <Drawer.Title>Charles Kolb</Drawer.Title>
                    </Drawer.Header>
                    <Drawer.Content>
                        <p>Introduction:</p>
                        <p>Hello I'm Charles Kolb welcome to my dev page!</p>
                        <p>Please click on the tabs to the left to learn more about me!</p>
                    </Drawer.Content>
                </Drawer.Popup>
            </Drawer.Portal>
        </Drawer.Root>
    )
}

export default SideBar
