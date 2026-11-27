import React from 'react';
import { PageId } from '../types/marketplace';
import { getPageUrl } from '../utils/routing';

interface NavLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  page: PageId;
  searchQuery?: string;
  onNavigate: (page: PageId) => void;
  beforeNavigate?: () => void;
}

export const NavLink: React.FC<NavLinkProps> = ({
  page,
  searchQuery,
  onNavigate,
  beforeNavigate,
  onClick,
  children,
  ...rest
}) => {
  const href = getPageUrl(page, searchQuery);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    if (beforeNavigate) beforeNavigate();
    onNavigate(page);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
