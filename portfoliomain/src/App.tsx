import SideBar from "./components/main/sidebar"
import TabBar from "./components/main/tabbar"
function App() {

  return (
    <div className=" d-flex row">
      <div className="col-lg-6">
      <SideBar />
      </div>
      <div className="col-lg-6">
      <TabBar />
      </div>
    </div>
  )
}

export default App
