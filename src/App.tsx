// Import Layout
import { useState } from "react"
import { Nav } from "./layouts/nav/Nav"
import { SideBar } from "./layouts/sideBar/SideBar"
import { Notes } from "./layouts/notes/Notes"

// Component App
function App() {
  // State
  const [sideBarOpen, setSideBarOpen] = useState(false)

  // Handle Side Bar
  const handleSideBar = () => {
    setSideBarOpen(!sideBarOpen)
  }

  return (
    <>
      {/* Layout Nav */}
      <Nav handleSideBar={handleSideBar} />
      {/* Layout Side Bar */}
      <SideBar sideBarOpen={sideBarOpen} />
      {/* Layout Notes */}
      <Notes />
    </>
  )
}

// Export Component App
export default App
