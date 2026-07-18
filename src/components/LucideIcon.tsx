import * as Icons from 'lucide-react';

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = '', size = 20 }: LucideIconProps) {
  // Safe mapping for custom or potentially missing icons
  let IconComponent = (Icons as any)[name];

  if (!IconComponent) {
    // Fallback overrides
    if (name === 'Html5') IconComponent = Icons.CodeXml || Icons.Code;
    else if (name === 'Css3') IconComponent = Icons.Palette;
    else {
      // Default fallback
      IconComponent = Icons.HelpCircle;
    }
  }

  return <IconComponent className={className} size={size} />;
}
