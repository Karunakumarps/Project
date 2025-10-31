import React from 'react';
import * as LucideIcons from 'lucide-react';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  className?: string;
}

export const Icons = {
  // Navigation and Actions
  Power: (props: IconProps) => <LucideIcons.Power {...props} />,
  ChevronRight: (props: IconProps) => <LucideIcons.ChevronRight {...props} />,
  ChevronLeft: (props: IconProps) => <LucideIcons.ChevronLeft {...props} />,
  X: (props: IconProps) => <LucideIcons.X {...props} />,
  Plus: (props: IconProps) => <LucideIcons.Plus {...props} />,
  Play: (props: IconProps) => <LucideIcons.Play {...props} />,
  
  // Form and Input
  Mail: (props: IconProps) => <LucideIcons.Mail {...props} />,
  Lock: (props: IconProps) => <LucideIcons.Lock {...props} />,
  User: (props: IconProps) => <LucideIcons.User {...props} />,
  Pencil:(props: IconProps) => <LucideIcons.Pencil {...props} />,
  
  // Features and Benefits
  Zap: (props: IconProps) => <LucideIcons.Zap {...props} />,
  Shield: (props: IconProps) => <LucideIcons.Shield {...props} />,
  Heart: (props: IconProps) => <LucideIcons.Heart {...props} />,
  Sparkles: (props: IconProps) => <LucideIcons.Sparkles {...props} />,
  Sun: (props: IconProps) => <LucideIcons.Sun {...props} />,
  Leaf: (props: IconProps) => <LucideIcons.Leaf {...props} />,
  
  // Smart Home Devices
  Lightbulb: (props: IconProps) => <LucideIcons.Lightbulb {...props} />,
  Fan: (props: IconProps) => <LucideIcons.Fan {...props} />,
  Tv: (props: IconProps) => <LucideIcons.Tv {...props} />,
  Smartphone: (props: IconProps) => <LucideIcons.Smartphone {...props} />,
  Snowflake: (props: IconProps) => <LucideIcons.Snowflake {...props} />,
  Music: (props: IconProps) => <LucideIcons.Music {...props} />,
  
  // Additional Icons
  Quote: (props: IconProps) => <LucideIcons.Quote {...props} />,
  Wifi: (props: IconProps) => <LucideIcons.Wifi {...props} />,
  Camera: (props: IconProps) => <LucideIcons.Camera {...props} />,
  Speaker: (props: IconProps) => <LucideIcons.Speaker {...props} />,
  Thermometer: (props: IconProps) => <LucideIcons.Thermometer {...props} />,
  Phone: (props: IconProps) => <LucideIcons.Phone {...props} />,
  Mic: (props: IconProps) => <LucideIcons.Mic {...props} />,
  Radio: (props: IconProps) => <LucideIcons.Radio {...props} />,
  Printer: (props: IconProps) => <LucideIcons.Printer {...props} />,
  Monitor: (props: IconProps) => <LucideIcons.Monitor {...props} />,
  Coffee: (props: IconProps) => <LucideIcons.Coffee {...props} />,
  Lamp: (props: IconProps) => <LucideIcons.Lamp {...props} />,
  Wind: (props: IconProps) => <LucideIcons.Wind {...props} />,
  VideoIcon: (props: IconProps) => <LucideIcons.Video {...props} />,
  Gamepad: (props: IconProps) => <LucideIcons.Gamepad {...props} />,
  Bluetooth: (props: IconProps) => <LucideIcons.Bluetooth {...props} />,
  Eye: (props: IconProps) => <LucideIcons.Eye {...props} />,
EyeOff: (props: IconProps) => <LucideIcons.EyeOff {...props} />,

};