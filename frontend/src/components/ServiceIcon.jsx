import {
  Building2,
  Compass,
  Factory,
  FlaskConical,
  Sprout,
  Wrench,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  Compass,
  Zap,
  Factory,
  Building2,
  Sprout,
  FlaskConical,
  Wrench,
};

export default function ServiceIcon({ name, className = 'h-5 w-5' }) {
  const Icon = ICON_MAP[name] || Wrench;
  return <Icon className={className} aria-hidden="true" />;
}
