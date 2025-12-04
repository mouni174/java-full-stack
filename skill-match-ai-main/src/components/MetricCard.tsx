import React from 'react';
import { Card } from '@/components/ui/card';

interface MetricCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode; // accept element or component
  trend?: string;
  color?: 'primary' | 'secondary' | 'accent';
}

export const MetricCard = ({ title, value, icon, trend, color = 'primary' }: MetricCardProps) => {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/10 text-secondary',
    accent: 'bg-accent/10 text-accent',
  };

  return (
    <Card className="gradient-card shadow-smooth p-6 transition-smooth hover:shadow-lg hover:scale-105">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <h3 className="text-3xl font-bold mt-2">{value}</h3>
          {trend && <p className="text-sm text-secondary mt-1">{trend}</p>}
        </div>
        <div className={`p-4 rounded-xl ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </Card>
  );
};

export default MetricCard;