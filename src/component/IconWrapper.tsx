import { Home, Building2, Hammer } from 'lucide-react';

const iconMap: Record<string, any> = {
  Home,
  Building2,
  Hammer,
};

interface Props {
  iconName: string;
}

export default function IconWrapper({ iconName }: Props) {
  const Icon = iconMap[iconName];
  if (!Icon) return null;
  return <Icon className="w-10 h-10 text-accent" />;
}
