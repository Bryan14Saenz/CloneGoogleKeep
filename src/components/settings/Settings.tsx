// Import React
import { useState, useEffect, useRef } from "react"
// Import Component
import { Button } from "..";
// Import Icons
import { FaArrowRotateRight, FaList } from "react-icons/fa6";
import { IoGrid, IoSettings } from "react-icons/io5";
// Import Styles
import "./settings.scss";


// Component Setting
export const Setting = () => {
  // Refs
  const settingsRef = useRef<HTMLDivElement>(null);
  const settingsMenuRef = useRef<HTMLDivElement>(null);

  // Stated
  const [gridPosition, setGridPosition] = useState<boolean>(true);
  const [isActive, setIsActive] = useState<boolean>(false);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        settingsMenuRef.current &&
        !settingsMenuRef.current.contains(event.target as Node) &&
        settingsRef.current &&
        !settingsRef.current.contains(event.target as Node) &&
        isActive
      ) {
        setIsActive(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isActive]);

  // Handle Icon Grid
  const handleIcon = () => {
    setGridPosition((prevMode) => !prevMode)
  }

  // Handle Active Setting
  const handleActive = () => {
    setIsActive((prevMode) => !prevMode)
  }

  return (
    <>
      {/* Setting */}
      <div className="setting" ref={settingsRef}>
        {/* Setting Rotate */}
        <Button className="setting__rotate">
          <FaArrowRotateRight />
        </Button>
        {/* Setting Grid */}
        <Button className="setting__grid" onClick={handleIcon}>
          {gridPosition ? <IoGrid /> : <FaList />}
        </Button>
        {/* Setting Settings */}
        <Button className="setting__settings" onClick={handleActive}>
          <IoSettings />
        </Button>
      </div>
      {/* Setting Active */}
      {isActive &&
        <div className="setting__active" ref={settingsMenuRef}>
          <ul>
            <li>Configuración</li>
            <li>Modo Oscuro</li>
            <li>Enviar Comentarios</li>
            <li>Ayuda</li>
            <li>Descargar App</li>
          </ul>
        </div>}
    </>
  )
}