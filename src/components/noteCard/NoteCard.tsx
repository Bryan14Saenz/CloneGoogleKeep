// Import Styles
import { FaX } from "react-icons/fa6"
import "./noteCard.scss"

// Interface NoteCard Props
interface NoteCardProps {
  note: string[]
  onDelete: (index: number) => void
}

// Component NoteCard
export const NoteCard = ({ note, onDelete }: NoteCardProps) => {
  return (
    <div className="noteCard">
      {note.map((note, index) => (
        <div className="noteCard__note" key={index}>
          <p>{note}</p>
          <button onClick={() => onDelete(index)}>
            <FaX />
          </button>
        </div>
      ))}
      {
        note.length === 0 && (
          <p className="noteCard__text">Las notas que agregas aparecerán aquí</p>
        )
      }
    </div>
  )
}