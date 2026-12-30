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
    <div className="group relative overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-300 opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-md">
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