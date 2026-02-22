import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

interface ChartData {
  name: string;
  value: number;
  [key: string]: any;
}

interface SimpleBarChartProps {
  data: ChartData[];
  dataKey?: string;
  className?: string;
}

export const SimpleBarChart = ({ data, dataKey = "value", className }: SimpleBarChartProps) => (
  <div className={className}>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
        <XAxis dataKey="name" className="text-muted-foreground" />
        <YAxis className="text-muted-foreground" />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'hsl(var(--card))', 
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px' 
          }} 
        />
        <Bar dataKey={dataKey} fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

interface SimpleLineChartProps {
  data: ChartData[];
  dataKey?: string;
  className?: string;
}

export const SimpleLineChart = ({ data, dataKey = "value", className }: SimpleLineChartProps) => (
  <div className={className}>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
        <XAxis dataKey="name" className="text-muted-foreground" />
        <YAxis className="text-muted-foreground" />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'hsl(var(--card))', 
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px' 
          }} 
        />
        <Line 
          type="monotone" 
          dataKey={dataKey} 
          stroke="hsl(var(--primary))" 
          strokeWidth={3}
          dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

interface SimplePieChartProps {
  data: ChartData[];
  className?: string;
}

const COLORS = [
  'hsl(var(--primary))',
  'hsl(var(--secondary))',
  'hsl(var(--accent))',
  'hsl(var(--success))',
  'hsl(var(--warning))',
];

export const SimplePieChart = ({ data, className }: SimplePieChartProps) => (
  <div className={className}>
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'hsl(var(--card))', 
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px' 
          }} 
        />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

// Financial chart with revenue, cost, and profit lines
interface FinancialPoint { name: string; revenue: number; cost: number; profit: number; }
interface FinancialLineChartProps { data: FinancialPoint[]; className?: string; }

export const FinancialLineChart = ({ data, className }: FinancialLineChartProps) => (
  <div className={className}>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
        <XAxis dataKey="name" className="text-muted-foreground" />
        <YAxis className="text-muted-foreground" />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'hsl(var(--card))', 
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px' 
          }} 
        />
        <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 3 }} />
        <Line type="monotone" dataKey="cost" stroke="hsl(var(--warning))" strokeWidth={3} dot={{ r: 3 }} />
        <Line type="monotone" dataKey="profit" stroke="hsl(var(--success))" strokeWidth={3} dot={{ r: 3 }} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);