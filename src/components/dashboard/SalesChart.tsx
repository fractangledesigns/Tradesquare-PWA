
"use client"
import { Bar, BarChart, CartesianGrid, XAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const data = [
  { name: 'Number of items sold', value: 0 },
  { name: 'Average gross sales amount', value: 0 },
  { name: 'Coupon amount', value: 0 },
  { name: 'Number of orders', value: 0 },
  { name: 'Average net sales amount', value: 0 },
  { name: 'Shipping amount', value: 0 },
];

export function SalesChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sales this Month</CardTitle>
      </CardHeader>
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" barSize={20} margin={{ top: 5, right: 30, left: 100, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" hide />
            <XAxis dataKey="name" type="category" axisLine={false} tickLine={false} />
            <Tooltip />
            <Bar dataKey="value" fill="#8884d8" radius={[0, 4, 4, 0]} background={{ fill: '#eee', radius: [0, 4, 4, 0] }} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
