import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';

export const socials = {
  github: {
    label: 'GitHub',
    url: 'https://github.com/Aditya26-05',
    username: 'Aditya26-05',
    icon: GithubIcon,
  },
  linkedin: {
    label: 'LinkedIn',
    url: '#', // Update with real LinkedIn URL
    icon: LinkedinIcon,
  },
  email: {
    label: 'Email',
    url: 'mailto:your.email@example.com', // Update with real email
    icon: Mail,
  },
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];
