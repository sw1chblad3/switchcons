import { Mail, MessageCircle, Send } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ContactInfo } from '../types';

interface SocialDockProps {
  contact: ContactInfo;
}

interface SocialLink {
  href: string;
  label: string;
  icon: LucideIcon;
  color: string;
}

export function SocialDock({ contact }: SocialDockProps) {
  const links: SocialLink[] = [
    {
      href: contact.telegram,
      label: 'Телеграм',
      icon: Send,
      color: 'hover:border-sky-400/60 hover:text-sky-300',
    },
    {
      href: contact.max,
      label: 'Макс',
      icon: MessageCircle,
      color: 'hover:border-violet-400/60 hover:text-violet-300',
    },
    {
      href: `mailto:${contact.email}`,
      label: 'Почта',
      icon: Mail,
      color: 'hover:border-jade/60 hover:text-jade-soft',
    },
  ].filter((link) => link.href && link.href.trim() !== '');

  if (links.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
    >
      {links.map((link) => {
        const Icon = link.icon;
        const isExternal = link.href.startsWith('http');

        return (
          <a
            key={link.label}
            href={link.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={link.label}
            className={`glass group relative flex h-12 w-12 items-center justify-center rounded-full border border-line text-sage transition-all duration-300 hover:scale-110 ${link.color}`}
          >
            <Icon className="h-5 w-5" />
            <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg bg-ink-2 px-3 py-1.5 text-xs font-medium text-ice opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
              {link.label}
            </span>
          </a>
        );
      })}
    </motion.div>
  );
}