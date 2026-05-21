import industry1 from '../assets/Industry Section/Industry Image.png';
import industry2 from '../assets/Industry Section/image 220.png';
import industry3 from '../assets/Industry Section/image 221.png';
import type { IndustryItem } from '../types';

export const industries: IndustryItem[] = [
  {
    id: 1,
    title: 'Fintech',
    description:
      'Secure financial products built for modern payments, analytics, and customer trust.',
    image: industry1,
  },
  {
    id: 2,
    title: 'E-commerce',
    description:
      'Fast commerce platforms designed to convert visitors into loyal customers.',
    image: industry2,
  },
  {
    id: 3,
    title: 'Healthcare',
    description:
      'Patient-first digital experiences that meet compliance, privacy, and usability standards.',
    image: industry3,
  },
];
