import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => {
  return (
    <div className="text-center p-6 rounded-xl bg-card border border-border/50 hover:shadow-card transition-all duration-300">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-warm mb-4">
        <Icon className="w-8 h-8 text-primary-foreground" />
      </div>
      <h3 className="text-lg font-light text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground font-light">{description}</p>
    </div>
  );
};

export default FeatureCard;
