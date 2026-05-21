import portfolio1 from '../assets/Portofolio Card/Portofolio 1.png';
import portfolio2 from '../assets/Portofolio Card/Portofolio 2.png';
import portfolio3 from '../assets/Portofolio Card/Portofolio 3.png';
import type { PortfolioProject } from '../types';

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 1,
    title: 'Willy Nielsen',
    category: 'Landing Page',
    status: 'Portfolio 1',
    image: portfolio1,
  },
  {
    id: 2,
    title: 'Modern Finance Platform',
    category: 'UI Dashboard',
    status: 'Portfolio 2',
    image: portfolio2,
  },
  {
    id: 3,
    title: 'Startup Publisher',
    category: 'Website Redesign',
    status: 'Portfolio 3',
    image: portfolio3,
  },
];
