import { Link } from 'react-router-dom';

interface MenuItem {
  label: string;
  href: string;
  isRoute?: boolean;
}

interface NavigationMenuProps {
  items: MenuItem[];
  onItemClick?: () => void;
  onContactClick?: () => void;
  className?: string;
  showContactButton?: boolean;
  contactButtonClassName?: string;
}

export function NavigationMenu({ 
  items, 
  onItemClick, 
  onContactClick,
  className = '',
  showContactButton = false,
  contactButtonClassName = ''
}: NavigationMenuProps) {
  return (
    <>
      {items.map((item) => (
        item.isRoute ? (
          <Link
            key={item.label}
            to={item.href}
            className={className}
            onClick={onItemClick}
          >
            {item.label}
          </Link>
        ) : (
          <a
            key={item.label}
            href={item.href}
            className={className}
            onClick={onItemClick}
          >
            {item.label}
          </a>
        )
      ))}
      {showContactButton && onContactClick && (
        <button
          onClick={onContactClick}
          className={`${contactButtonClassName} cursor-pointer`}
          type="button"
        >
          Contact
        </button>
      )}
    </>
  );
}
