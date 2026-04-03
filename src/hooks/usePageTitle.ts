import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TITLE_MAP: Record<string, string> = {
  '/': 'Studio — Premium Digital Design & Engineering',
  '/services': 'Services — Studio',
  '/work': 'Our Work — Studio',
  '/about': 'About Us — Studio',
  '/pricing': 'Pricing — Studio',
  '/faq': 'FAQ — Studio',
  '/contact': 'Start a Project — Studio',
};

export const usePageTitle = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = TITLE_MAP[pathname] || 'Studio — Digital Design';
  }, [pathname]);

  useEffect(() => {
    window.scrollTo(0, 0); 
  }, [pathname]);
};
