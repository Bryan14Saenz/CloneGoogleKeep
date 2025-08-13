// Import React
import { useState } from "react"
// Import Component
import { Links } from "../../components/links/Links"
// Import Icons
import { RiDeleteBin6Line } from "react-icons/ri"
import { IoFileTrayFullOutline } from "react-icons/io5"
import { AiOutlineBulb } from "react-icons/ai"
import { GoPencil } from "react-icons/go"
import { HiOutlineBellAlert } from "react-icons/hi2"
// Import Styles
import "./sideBar.scss"

// Interface SideBar Props
interface SideBarProps {
  sideBarOpen: boolean
}

// Array Links
const links = [
  { icon: <AiOutlineBulb />, children: "Notas" },
  { icon: <HiOutlineBellAlert />, children: "Recordatorio" },
  { icon: <GoPencil />, children: "Editar Etiquetas" },
  { icon: <IoFileTrayFullOutline />, children: "Archivar" },
  { icon: <RiDeleteBin6Line />, children: "Papelera" },
]

// Component Side Bar
export const SideBar = ({ sideBarOpen }: SideBarProps) => {
  // State
  const [active, setActive] = useState(0)

  // Handle Active
  const handleActive = (index: number) => {
    setActive(index)
  }

  return (
    <aside className={sideBarOpen ? "sideBar" : "sideBar close"}>
      <ul>
        {links.map((link, index) => (
          <Links key={index} icon={link.icon} children={link.children} className={active === index ? "active" : ""} onClick={() => handleActive(index)} />
        ))}
      </ul>
    </aside>
  )
}