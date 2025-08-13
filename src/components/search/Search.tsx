// Import Component
import { Button } from "../button/Button"
// Import Icons
import { FaSearch } from "react-icons/fa"
import { FaX } from "react-icons/fa6"
// Import Styles
import "./search.scss"

// Component Search
export const Search = () => {
  return (
    <div className="search">
      <Button className="search__button">
        {<FaSearch />}
      </Button>
      <input type="text" placeholder="Search" />
      <Button className="cerrar__button">
        {<FaX />}
      </Button>
    </div>
  )
}