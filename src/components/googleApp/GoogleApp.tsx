// Import Icons
import { TbGridDots } from "react-icons/tb"
// Import Img
import example from '../../assets/img/example.png'
// Import Styles
import './googleApp.scss'

// Component Google App
export const GoogleApp = () => {
  return (
    <div className="googleApp">
      {/* Google App Dots */}
      <div className="googleApp__dots">
        <TbGridDots />
      </div>
      {/* Google App Img */}
      <div className="img">
        <img src={example} alt="example" />
      </div>
    </div>
  )
}