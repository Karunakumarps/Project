import React from 'react';
import * as LucideIcons from 'lucide-react';

// export interface IconProps extends React.SVGProps<SVGSVGElement> {
//   size?: number | string;
//   className?: string;
// }

export const Icons = {
  // Navigation and Actions
  Power: (props) => <LucideIcons.Power {...props} />,
  ChevronRight: (props) => <LucideIcons.ChevronRight {...props} />,
  ChevronLeft: (props) => <LucideIcons.ChevronLeft {...props} />,
  X: (props) => <LucideIcons.X {...props} />,
  Plus: (props) => <LucideIcons.Plus {...props} />,
  Play: (props) => <LucideIcons.Play {...props} />,
  
  // Form and Input
  Mail: (props) => <LucideIcons.Mail {...props} />,
  Lock: (props) => <LucideIcons.Lock {...props} />,
  User: (props) => <LucideIcons.User {...props} />,
  Pencil:(props) => <LucideIcons.Pencil {...props} />,
  
  // Features and Benefits
  Zap: (props) => <LucideIcons.Zap {...props} />,
  Shield: (props) => <LucideIcons.Shield {...props} />,
  Heart: (props) => <LucideIcons.Heart {...props} />,
  Sparkles: (props) => <LucideIcons.Sparkles {...props} />,
  Sun: (props) => <LucideIcons.Sun {...props} />,
  Leaf: (props) => <LucideIcons.Leaf {...props} />,
  
  // Smart Home Devices
  Lightbulb: (props) => <LucideIcons.Lightbulb {...props} />,
  Fan: (props) => <LucideIcons.Fan {...props} />,
  Tv: (props) => <LucideIcons.Tv {...props} />,
  Smartphone: (props) => <LucideIcons.Smartphone {...props} />,
  Snowflake: (props) => <LucideIcons.Snowflake {...props} />,
  Music: (props) => <LucideIcons.Music {...props} />,
  
  // Additional Icons
  Quote: (props) => <LucideIcons.Quote {...props} />,
  Wifi: (props) => <LucideIcons.Wifi {...props} />,
  Camera: (props) => <LucideIcons.Camera {...props} />,
  Speaker: (props) => <LucideIcons.Speaker {...props} />,
  Thermometer: (props) => <LucideIcons.Thermometer {...props} />,
  Phone: (props) => <LucideIcons.Phone {...props} />,
  Mic: (props) => <LucideIcons.Mic {...props} />,
  Radio: (props) => <LucideIcons.Radio {...props} />,
  Printer: (props) => <LucideIcons.Printer {...props} />,
  Monitor: (props) => <LucideIcons.Monitor {...props} />,
  Coffee: (props) => <LucideIcons.Coffee {...props} />,
  Lamp: (props) => <LucideIcons.Lamp {...props} />,
  Wind: (props) => <LucideIcons.Wind {...props} />,
  VideoIcon: (props) => <LucideIcons.Video {...props} />,
  Gamepad: (props) => <LucideIcons.Gamepad {...props} />,
  Bluetooth: (props) => <LucideIcons.Bluetooth {...props} />,
  Eye: (props) => <LucideIcons.Eye {...props} />,
EyeOff: (props) => <LucideIcons.EyeOff {...props} />,

};