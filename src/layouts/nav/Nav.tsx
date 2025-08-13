// Import Component
import { Button, GoogleApp, Setting, Search } from "../../components"
// Import Icons
import { GrMenu } from "react-icons/gr"
// Import Img
import icon from "../../assets/img/icon.ico"
// Import Styles
import "./nav.scss"

// Interface Nav Props
interface NavProps {
  handleSideBar: () => void
}

// Layout Nav
export const Nav = ({ handleSideBar }: NavProps) => {
  return (
    <nav className="nav">
      <div className="nav__utilities">
        <Button onClick={handleSideBar}>
          {<GrMenu />}
        </Button>
        <div className="nav__logo">
          <img src={icon} alt="icon" />
          <p>Keep</p>
        </div>
      </div>
      <Search />
      <div className="nav__setting">
        <Setting />
        <GoogleApp />
      </div>
    </nav>
  )
}