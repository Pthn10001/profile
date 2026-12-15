import { Facebook, Github, Globe, Linkedin, MessageCircle, Twitter } from 'lucide-react';
import type { SocialIconName } from '@/types/portfolio';

interface SocialIconProps {
  name: SocialIconName;
  className?: string;
}

export function SocialIcon({ name, className = 'h-4 w-4' }: SocialIconProps) {
  switch (name) {
    case 'github':
      return <Github className={className} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} aria-hidden="true" />;
    case 'facebook':
      return <Facebook className={className} aria-hidden="true" />;
    case 'message':
      return <MessageCircle className={className} aria-hidden="true" />;
    case 'x':
      return <Twitter className={className} aria-hidden="true" />;
    case 'globe':
    default:
      return <Globe className={className} aria-hidden="true" />;
  }
}
