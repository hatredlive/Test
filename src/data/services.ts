import webDevelopmentIcon from '../assets/Icon/Property 1=Web Development.png';
import mobileIcon from '../assets/Icon/Property 1=Mobile App Development.png';
import uiIcon from '../assets/Icon/Property 1=UI, Property 2=UX Design.png';
import cloudIcon from '../assets/Icon/Property 1=Cloud Solutions.png';
import softwareIcon from '../assets/Icon/Property 1=Software Development.png';
import infraIcon from '../assets/Icon/Property 1=IT Infrastructure.png';
import securityIcon from '../assets/Icon/Property 1=Cybersecurity Services.png';
import qaIcon from '../assets/Icon/Property 1=QA Solutions.png';
import supportIcon from '../assets/Icon/Property 1=IT Consulting & Support.png';
import type { ServiceItem } from '../types';

export const services: ServiceItem[] = [
  {
    id: 1,
    title: 'Web Development',
    description:
      'Build fast, secure, and scalable websites with modern front-end and backend stacks.',
    icon: webDevelopmentIcon,
  },
  {
    id: 2,
    title: 'Mobile App Development',
    description:
      'Create intuitive mobile experiences for iOS and Android using cross-platform tools.',
    icon: mobileIcon,
  },
  {
    id: 3,
    title: 'UI/UX Design',
    description:
      'Design product experiences that feel premium, easy to use, and conversion-focused.',
    icon: uiIcon,
  },
  {
    id: 4,
    title: 'Cloud Solutions',
    description:
      'Migrate, optimize, and operate cloud infrastructure with strong security and reliability.',
    icon: cloudIcon,
  },
  {
    id: 5,
    title: 'Software Development',
    description:
      'Deliver custom software with clean architecture, strong test coverage, and fast iteration.',
    icon: softwareIcon,
  },
  {
    id: 6,
    title: 'IT Infrastructure',
    description:
      'Maintain robust IT operations with network, storage, and workspace infrastructure support.',
    icon: infraIcon,
  },
  {
    id: 7,
    title: 'Cybersecurity Services',
    description:
      'Protect your systems with security assessments, monitoring, and incident response.',
    icon: securityIcon,
  },
  {
    id: 8,
    title: 'QA Solutions',
    description:
      'Ensure product quality with manual and automated testing across every release.',
    icon: qaIcon,
  },
  {
    id: 9,
    title: 'IT Consulting & Support',
    description:
      'Partner with experts for strategy, governance, and ongoing technical support.',
    icon: supportIcon,
  },
];
