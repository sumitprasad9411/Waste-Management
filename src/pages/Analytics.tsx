import { useState } from "react";
import { Calendar, Download, RefreshCw, TrendingUp, BarChart3, DollarSign, Clock, Target } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, AreaChart, Area } from "recharts";

const monthlyData = [
  { month: "Jan", total: 115, resolved: 98 },
  { month: "Feb", total: 142, resolved: 118 },
  { month: "Mar", total: 165, resolved: 135 },
  { month: "Apr", total: 158, resolved: 128 },
  { month: "May", total: 187, resolved: 165 },
  { month: "Jun", total: 205, resolved: 189 },
];

const wardPerformanceData = [
  { ward: "Ward 1", score: 95 },
  { ward: "Ward 2", score: 88 },
  { ward: "Ward 3", score: 92 },
  { ward: "Ward 4", score: 96 },
  { ward: "Ward 5", score: 85 },
];

const efficiencyTrendData = [
  { week: "Week 1", efficiency: 85 },
  { week: "Week 2", efficiency: 89 },
  { week: "Week 3", efficiency: 92 },
  { week: "Week 4", efficiency: 94 },
];

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("30");

  const kpiCards = [
    {
      title: "Resolution Rate",
      value: "94.2%",
      change: "+2.1% from last month",
      changeType: "positive",
      icon: Target,
      color: "bg-success",
    },
    {
      title: "Avg Response Time",
      value: "2.4 hrs",
      change: "-0.3 hrs improvement",
      changeType: "positive",
      icon: Clock,
      color: "bg-blue-500",
    },
    {
      title: "Efficiency Score",
      value: "4.7/5",
      change: "+0.2 from last month",
      changeType: "positive",
      icon: BarChart3,
      color: "bg-success",
    },
    {
      title: "Cost Savings",
      value: "₹2.4L",
      change: "+12% this quarter",
      changeType: "positive",
      icon: DollarSign,
      color: "bg-warning",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Analytics Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
          <p className="text-gray-600">Insights and trends for waste management performance</p>
        </div>
        
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 Days</SelectItem>
              <SelectItem value="30">Last 30 Days</SelectItem>
              <SelectItem value="90">Last 3 Months</SelectItem>
              <SelectItem value="365">Last Year</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((kpi, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow animate-scale-in">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${kpi.color}`}>
                  <kpi.icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">
                  {kpi.title}
                </p>
                <p className="text-2xl font-bold text-gray-900 mb-2">
                  {kpi.value}
                </p>
                <p className={`text-sm flex items-center gap-1 ${
                  kpi.changeType === 'positive' ? 'text-success' : 'text-destructive'
                }`}>
                  <TrendingUp className="h-4 w-4" />
                  {kpi.change}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Reports Trend */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Monthly Reports Trend
            </CardTitle>
            <CardDescription>
              Compare total reports vs resolved reports over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" />
                  <XAxis 
                    dataKey="month" 
                    className="text-gray-600"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    className="text-gray-600"
                    tick={{ fontSize: 12 }}
                  />
                  <Bar 
                    dataKey="total" 
                    fill="hsl(var(--primary))" 
                    name="Total Reports"
                    radius={[2, 2, 0, 0]}
                  />
                  <Bar 
                    dataKey="resolved" 
                    fill="hsl(var(--success))" 
                    name="Resolved"
                    radius={[2, 2, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-primary"></div>
                <span>Total Reports</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-success"></div>
                <span>Resolved</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ward Performance */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Ward Performance
            </CardTitle>
            <CardDescription>
              Performance scores across different ward areas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={wardPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" />
                  <XAxis 
                    dataKey="ward" 
                    className="text-gray-600"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    className="text-gray-600"
                    tick={{ fontSize: 12 }}
                    domain={[0, 100]}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="hsl(var(--primary))" 
                    fill="hsl(var(--primary))"
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-center text-sm text-gray-600">
              Average performance score across all wards
            </div>
          </CardContent>
        </Card>

        {/* Efficiency Trend */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Efficiency Trend
            </CardTitle>
            <CardDescription>
              Weekly efficiency improvements over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={efficiencyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" />
                  <XAxis 
                    dataKey="week" 
                    className="text-gray-600"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    className="text-gray-600"
                    tick={{ fontSize: 12 }}
                    domain={[80, 100]}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="efficiency" 
                    stroke="hsl(var(--success))" 
                    strokeWidth={3}
                    dot={{ fill: "hsl(var(--success))", strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-center text-sm text-gray-600">
              Current efficiency trend showing consistent improvement
            </div>
          </CardContent>
        </Card>

        {/* Performance Summary */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Performance Summary</CardTitle>
            <CardDescription>
              Key metrics and achievements this month
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-success/10 rounded-lg">
                <div className="text-2xl font-bold text-success">156</div>
                <div className="text-sm text-gray-600">Reports Resolved</div>
              </div>
              <div className="text-center p-4 bg-warning/10 rounded-lg">
                <div className="text-2xl font-bold text-warning">12</div>
                <div className="text-sm text-gray-600">Pending Reviews</div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Resolution Rate</span>
                <span className="text-sm text-success font-medium">94.2%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-success h-2 rounded-full transition-all duration-300" 
                  style={{ width: '94.2%' }}
                ></div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Response Time</span>
                <span className="text-sm text-blue-600 font-medium">2.4 hrs avg</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
                  style={{ width: '76%' }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}