import Background from "./components/main/background"
import SideBar from "./components/main/sidebar"
import TabBar from "./components/main/tabbar"
function App() {

  return (
    <>
      <Background />
      <div className="d-flex row mx-0 flex-grow-1 app-container">
        <div className="col-lg-4 col-md-6 col-12 ps-0 app-sidebar-wrapper">
          <SideBar />
        </div>
        <div className="col-lg-8 col-md-6 col-12 app-content-wrapper">
          <TabBar />
        </div>
      </div>
    </>
  )
}

export default App
