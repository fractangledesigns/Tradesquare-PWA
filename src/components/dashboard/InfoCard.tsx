
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type Stat = {
  label: string;
  value: number;
  color?: string;
};

type InfoCardProps = {
  title: string;
  icon: React.ReactNode;
  stats: Stat[];
  action?: {
    label: string;
    href: string;
  };
};

export function InfoCard({ title, icon, stats, action }: InfoCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center gap-2">
            {icon}
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
        </div>
        {action && (
            <Link href={action.href} className="text-sm text-primary hover:underline">
                {action.label}
            </Link>
        )}
      </CardHeader>
      <CardContent>
        <ul className="space-y-1 text-sm text-gray-600">
            {stats.map(stat => (
                <li key={stat.label} className="flex justify-between items-center">
                    <span className={cn(stat.color)}>{stat.label}</span>
                    <span>{stat.value}</span>
                </li>
            ))}
        </ul>
      </CardContent>
    </Card>
  );
}
