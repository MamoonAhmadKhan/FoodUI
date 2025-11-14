import Header from "./components/Header"
import Main from "./components/Main"
import Sidebar from "./components/Sidebar"

function App() {

  return (
    <div className="py-7 px-7">
      <Header />
      <div className="grid grid-cols-12 gap-5 py-5">
        <Main />
        <Sidebar />
      </div>
    </div>
  )
}

export default App
