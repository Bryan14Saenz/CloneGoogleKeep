// Import For Component
import { useEffect, useState } from "react"
import { Input, NoteCard } from "../../components"



// Component Notes
export const Notes = () => {
  // State
  const [textNote, setTextNote] = useState('')
  const [notes, setNotes] = useState<string[]>([])

  // Handle Change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTextNote(e.target.value)
  }

  useEffect(() => {
    const storedNote = localStorage.getItem('notes')
    if (storedNote) {
      setNotes(JSON.parse(storedNote))
    }
  }, [])

  // Handle Delete
  const handleDelete = () => {
    setTextNote('')
  }

  // Handle Accept
  const handleAccept = () => {
    setTextNote('')
    setNotes([...notes, textNote])
    localStorage.setItem('notes', JSON.stringify([...notes, textNote]))
  }

  // Handle Delete Note
  const handleDeleteNote = (index: number) => {
    const newNotes = [...notes]
    newNotes.splice(index, 1)
    setNotes(newNotes)
    localStorage.setItem('notes', JSON.stringify(newNotes))
  }

  return (
    <>
      <Input textNote={textNote} onChange={handleChange} onAccept={handleAccept} onDelete={handleDelete} />
      <NoteCard note={notes} onDelete={handleDeleteNote} />
    </>
  )
}