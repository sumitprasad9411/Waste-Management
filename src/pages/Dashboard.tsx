import { Plus, FileText, AlertTriangle, CheckCircle, Users, TrendingUp, MapPin, UserPlus, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const stats = [
    {
      title: "Total Reports",
      value: "1,247",
      change: "+12% from last month",
      changeType: "positive",
      icon: FileText,
      color: "bg-primary",
    },
    {
      title: "Urgent Issues",
      value: "23",
      change: "-8% from yesterday",
      changeType: "negative", 
      icon: AlertTriangle,
      color: "bg-warning",
    },
    {
      title: "Resolved Today",
      value: "89",
      change: "+23% efficiency",
      changeType: "positive",
      icon: CheckCircle,
      color: "bg-success",
    },
    {
      title: "Active Users",
      value: "5,432",
      change: "+156 this week",
      changeType: "positive",
      icon: Users,
      color: "bg-blue-500",
    },
  ];

  const recentReports = [
    {
      id: 1,
      title: "Overflowing bin at Park Street",
      location: "Park Street, Sector 12",
      time: "2 hours ago",
      status: "urgent",
      ward: "Ward 15",
    },
    {
      id: 2,
      title: "Missed collection - Residential Area",
      location: "Green Valley Colony",
      time: "4 hours ago", 
      status: "pending",
      ward: "Ward 8",
    },
    {
      id: 3,
      title: "Waste segregation issue",
      location: "Market Square",
      time: "1 day ago",
      status: "resolved",
      ward: "Ward 22",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "urgent":
        return <Badge className="bg-urgent text-urgent-foreground">urgent</Badge>;
      case "pending":
        return <Badge className="bg-warning text-warning-foreground">pending</Badge>;
      case "resolved":
        return <Badge className="bg-success text-success-foreground">resolved</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="bg-gradient-primary text-white border-0 shadow-lg">
        <CardContent className="p-8">
          <h2 className="text-2xl font-bold mb-2">Welcome to ULB Waste Management</h2>
          <p className="text-white/90 text-lg">
            Monitor, manage, and optimize waste collection across your urban area
          </p>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow animate-scale-in">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </p>
                <p className={`text-sm flex items-center gap-1 ${
                  stat.changeType === 'positive' ? 'text-success' : 'text-destructive'
                }`}>
                  <TrendingUp className="h-4 w-4" />
                  {stat.change}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Reports */}
        <div className="lg:col-span-2">
          <Card className="shadow-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Recent Reports
                </CardTitle>
              </div>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentReports.map((report) => (
                  <div key={report.id} className="flex items-start gap-4 p-4 rounded-lg border border-gray-100 hover:shadow-sm transition-shadow">
                    <div className={`w-3 h-3 rounded-full mt-2 ${
                      report.status === 'urgent' ? 'bg-urgent' :
                      report.status === 'pending' ? 'bg-warning' : 'bg-success'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 mb-1">
                        {report.title}
                      </h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {report.location}
                        </span>
                        <span>•</span>
                        <span>{report.time}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">
                          {report.ward}
                        </Badge>
                        {getStatusBadge(report.status)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Create New Report
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <MapPin className="h-4 w-4 mr-2" />
                View Map
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <UserPlus className="h-4 w-4 mr-2" />
                Manage Users
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Collection
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Today's Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">94.2%</div>
                <div className="text-sm text-muted-foreground mb-4">Resolution Rate</div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '94.2%' }}></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}