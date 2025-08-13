// Interface Links Props
interface LinksProps {
  icon: React.ReactNode;
  children: string;
  className?: string;
  onClick: () => void;
}

// Component Links
export const Links = ({ icon, children, onClick, className }: LinksProps) => {
  return (
    <li onClick={onClick} className={className}>
      {icon}
      <p>{children}</p>
    </li>
  )
}