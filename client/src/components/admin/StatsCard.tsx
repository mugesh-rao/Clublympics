import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '../ui/card';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  color?: string;
}

export const StatsCard = ({ title, value, icon: Icon, trend, trendUp, color = 'bg-[#144796]' }: StatsCardProps) => {
  return (
    <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8] hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-60 mb-2">
              {title}
            </p>
            <p className="font-medium text-black text-3xl tracking-[-0.80px] mb-2">
              {value}
            </p>
            {trend && (
              <p className={`font-medium text-sm tracking-[-0.24px] ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
                {trendUp ? '↑' : '↓'} {trend}
              </p>
            )}
          </div>
          <div className={`${color} w-12 h-12 rounded-full flex items-center justify-center`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
