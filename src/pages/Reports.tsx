import { useState } from "react";
import { Plus, Search, Filter, MoreHorizontal, AlertTriangle, Clock, CheckCircle, MapPin, Calendar, User } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const reports = [
  {
    id: 1,
    title: "Overflowing waste bin at Central Park",
    description: "The waste bin near the main entrance is overflowing and needs immediate attention.",
    location: "Central Park, Sector 12",
    status: "urgent",
    priority: "High",
    ward: "Ward 15",
    officer: "Officer Smith",
    date: "2024-01-15 09:30 AM",
    category: "Bin Overflow",
  },
  {
    id: 2,
    title: "Missed garbage collection",
    description: "Garbage collection was missed in residential area for 2 days.",
    location: "Green Valley Colony",
    status: "pending",
    priority: "Medium",
    ward: "Ward 8",
    officer: "Officer Wilson",
    date: "2024-01-15 11:45 AM",
    category: "Collection Issue",
  },
  {
    id: 3,
    title: "Waste segregation not followed",
    description: "Mixed waste found in segregated bins at market area.",
    location: "Market Square",
    status: "resolved",
    priority: "Low",
    ward: "Ward 22",
    officer: "Officer Davis",
    date: "2024-01-14 02:15 PM",
    category: "Segregation",
  },
  {
    id: 4,
    title: "Broken waste container",
    description: "Waste container is damaged and needs replacement.",
    location: "Main Street Junction",
    status: "pending",
    priority: "Medium",
    ward: "Ward 5",
    officer: "Officer Johnson",
    date: "2024-01-14 04:30 PM",
    category: "Equipment",
  },
];

export default function Reports() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [wardFilter, setWardFilter] = useState("all");

  const filteredReports = reports.filter(report => {
    const matchesSearch = searchQuery === "" || 
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || report.status === statusFilter;
    const matchesWard = wardFilter === "all" || report.ward === wardFilter;
    return matchesSearch && matchesStatus && matchesWard;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "urgent": return <AlertTriangle className="h-4 w-4" />;
      case "pending": return <Clock className="h-4 w-4" />;
      case "resolved": return <CheckCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "urgent":
        return <Badge className="bg-urgent text-urgent-foreground">Urgent</Badge>;
      case "pending":
        return <Badge className="bg-warning text-warning-foreground">Pending</Badge>;
      case "resolved":
        return <Badge className="bg-success text-success-foreground">Resolved</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high": return "text-urgent";
      case "medium": return "text-warning";
      case "low": return "text-success";
      default: return "text-gray-600";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search reports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>

            <Select value={wardFilter} onValueChange={setWardFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Wards" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Wards</SelectItem>
                <SelectItem value="Ward 5">Ward 5</SelectItem>
                <SelectItem value="Ward 8">Ward 8</SelectItem>
                <SelectItem value="Ward 15">Ward 15</SelectItem>
                <SelectItem value="Ward 22">Ward 22</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4 mr-2" />
          Create Report
        </Button>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredReports.map((report) => (
          <Card key={report.id} className="hover:shadow-lg transition-all duration-300 animate-scale-in">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {getStatusBadge(report.status)}
                  <Badge variant="outline" className="text-xs">
                    {report.category}
                  </Badge>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Edit Report</DropdownMenuItem>
                    <DropdownMenuItem>Assign Officer</DropdownMenuItem>
                    {report.status === "pending" && (
                      <>
                        <DropdownMenuItem>Mark as Urgent</DropdownMenuItem>
                        <DropdownMenuItem>Resolve</DropdownMenuItem>
                      </>
                    )}
                    {report.status === "urgent" && (
                      <DropdownMenuItem>Handle Urgent</DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div>
                <CardTitle className="text-lg mb-2 leading-tight">
                  {report.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {report.description}
                </CardDescription>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{report.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span>{report.date}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <div className="flex items-center gap-4 text-sm">
                  <span className={`font-medium ${getPriorityColor(report.priority)}`}>
                    Priority: {report.priority}
                  </span>
                  <Badge variant="outline" className="text-xs">
                    {report.ward}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <User className="h-3 w-3" />
                  <span className="text-xs">{report.officer}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                {report.status === "urgent" && (
                  <Button size="sm" className="flex-1 bg-warning hover:bg-warning/90">
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    Handle Urgent
                  </Button>
                )}
                {report.status === "pending" && (
                  <>
                    <Button size="sm" variant="outline" className="flex-1">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Resolve
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <AlertTriangle className="h-3 w-3 mr-1" />
                      Update
                    </Button>
                  </>
                )}
                {report.status === "resolved" && (
                  <Button size="sm" variant="outline" className="w-full" disabled>
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Completed
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredReports.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <div className="text-gray-500">
              <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">No reports found</h3>
              <p>Try adjusting your search criteria or filters.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}