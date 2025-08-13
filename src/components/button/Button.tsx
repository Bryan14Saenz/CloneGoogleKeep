// Interface ButtonProps
interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

// Component Button
export const Button = ({ children, onClick, className }: ButtonProps) => {
  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  )
} 