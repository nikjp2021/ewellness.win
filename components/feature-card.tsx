import { Feature } from '../data/verticals';
import { 
  Clipboard, 
  Store, 
  Globe, 
  Settings,
  Users,
  Calendar,
  BarChart3,
  Shield
} from 'lucide-react';

interface FeatureCardProps {
  feature: Feature;
}

const iconMap: { [key: string]: React.ReactNode } = {
  clipboard: <Clipboard className="h-6 w-6" />,
  store: <Store className="h-6 w-6" />,
  google: <Globe className="h-6 w-6" />,
  settings: <Settings className="h-6 w-6" />,
};

export default function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <div className="group relative rounded-xl border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-1">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
        {feature.icon ? iconMap[feature.icon] : <BarChart3 className="h-6 w-6" />}
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">
        {feature.title}
      </h3>
      <p className="text-sm text-muted-foreground">
        {feature.description}
      </p>
    </div>
  );
}