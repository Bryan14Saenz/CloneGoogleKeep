// Import Icons
import { IoCheckboxOutline } from 'react-icons/io5';
// Import Styles
import './input.scss'
import { GoPencil } from 'react-icons/go';
import { AiOutlinePicture } from 'react-icons/ai';
import { FaCheck, FaX } from 'react-icons/fa6';
import { Button } from '../button/Button';

// Interface Input Props
interface InputProps {
  textNote: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDelete: () => void;
  onAccept: () => void;
}

// Component Input
export const Input = ({ textNote, onChange, onDelete, onAccept }: InputProps) => {

  return (
    <>
      <div className='input'>
        <input type="text" placeholder="Add a note..." value={textNote} onChange={onChange} />
        {textNote.length === 0 && (
          <>
            <button className="check__button">
              <IoCheckboxOutline />
            </button>
            <button className="pencil__button">
              <GoPencil />
            </button>
            <button className="picture__button">
              <AiOutlinePicture />
            </button>
          </>
        )}
        {textNote.length > 0 && (
          <>
            <Button className="accept__button" onClick={onAccept}>
              <FaCheck />
            </Button>
            <Button className="delete__button" onClick={onDelete} >
              <FaX />
            </Button>
          </>
        )}
      </div>
    </>
  )
}