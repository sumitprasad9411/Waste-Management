import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Layers, Navigation, Filter, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import "leaflet/dist/leaflet.css";

// Mock data for map markers
const reports = [
  {
    id: 1,
    title: "Overflowing bin at Central Park",
    location: "Central Park, Sector 12",
    coordinates: [28.6139, 77.2090] as [number, number],
    status: "urgent",
    ward: "Ward 15",
    time: "2 hours ago",
  },
  {
    id: 2,
    title: "Missed garbage collection",
    location: "Green Valley Colony",
    coordinates: [28.6129, 77.2070] as [number, number],
    status: "pending",
    ward: "Ward 8", 
    time: "4 hours ago",
  },
  {
    id: 3,
    title: "Waste segregation issue",
    location: "Market Square",
    coordinates: [28.6149, 77.2110] as [number, number],
    status: "resolved",
    ward: "Ward 22",
    time: "1 day ago",
  },
  {
    id: 4,
    title: "Broken waste container",
    location: "Main Street",
    coordinates: [28.6159, 77.2080] as [number, number], 
    status: "pending",
    ward: "Ward 5",
    time: "6 hours ago",
  },
];

export default function MapView() {
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredReports = reports.filter(report => {
    const matchesStatus = selectedStatus === "all" || report.status === selectedStatus;
    const matchesSearch = searchQuery === "" || 
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "urgent": return "bg-urgent";
      case "pending": return "bg-warning";
      case "resolved": return "bg-success";
      default: return "bg-gray-500";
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-200px)]">
      {/* Map Controls Sidebar */}
      <div className="lg:col-span-1 space-y-6">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-primary" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search reports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Status</label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Legend</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-urgent"></div>
              <span className="text-sm">Urgent Reports</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-warning"></div>
              <span className="text-sm">Pending Reports</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-success"></div>
              <span className="text-sm">Resolved Reports</span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Reports ({filteredReports.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredReports.map((report) => (
                <div key={report.id} className="p-3 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
                  <div className="flex items-start gap-3">
                    <div className={`w-3 h-3 rounded-full mt-1 ${getStatusColor(report.status)}`} />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm text-gray-900 mb-1">
                        {report.title}
                      </h4>
                      <p className="text-xs text-gray-600 mb-2">
                        {report.location}
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">
                          {report.ward}
                        </Badge>
                        <span className="text-xs text-gray-500">{report.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Map Container */}
      <div className="lg:col-span-3">
        <Card className="shadow-md h-full">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="flex items-center gap-2">
              Interactive Map
              <span className="text-sm font-normal text-muted-foreground">
                Waste management reports visualization
              </span>
            </CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Layers className="h-4 w-4 mr-2" />
                Layers
              </Button>
              <Button variant="outline" size="sm">
                <Navigation className="h-4 w-4 mr-2" />
                My Location
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0 h-full">
            <div className="h-full min-h-[500px] rounded-lg overflow-hidden">
              <div className="h-full min-h-[500px] rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <div className="text-lg font-medium mb-2">Interactive Map</div>
                  <p>Map integration will be available here</p>
                  <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                    {filteredReports.map((report) => (
                      <div key={report.id} className="p-2 bg-white rounded border">
                        <div className={`w-2 h-2 rounded-full mb-1 ${getStatusColor(report.status)}`} />
                        <div className="font-medium text-xs">{report.title}</div>
                        <div className="text-xs text-gray-600">{report.location}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Map Footer Stats */}
            <div className="border-t bg-gray-50 p-4">
              <div className="flex justify-center gap-8 text-center">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-urgent rounded-full"></div>
                  <span className="text-sm font-medium">
                    {filteredReports.filter(r => r.status === 'urgent').length} Urgent
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-warning rounded-full"></div>
                  <span className="text-sm font-medium">
                    {filteredReports.filter(r => r.status === 'pending').length} Pending
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-sm font-medium">
                    {filteredReports.filter(r => r.status === 'resolved').length} Resolved
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  Showing {filteredReports.length} of {reports.length} reports
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}