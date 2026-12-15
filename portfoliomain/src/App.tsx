import SideBar from "./components/main/sidebar"
import TabBar from "./components/main/tabbar"
function App() {

  return (
    <div className=" d-flex row mx-0 flex-grow-1">
      <div className="col-lg-4 ps-0">
      <SideBar />
      </div>
      <div className="col-lg-8">
      <TabBar />
      </div>
    </div>
  )
}

export default App
