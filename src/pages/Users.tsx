import { useState } from "react";
import { Plus, Search, Filter, MoreVertical, Users as UsersIcon, Shield, User, Award, Phone, Mail, Calendar, MessageCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@email.com",
    role: "citizen",
    status: "active",
    phone: "+91 98765 43210",
    ward: "Ward 15",
    reports: 12,
    joinDate: "15/1/2024",
    avatar: "JD",
    lastActivity: "2 hours ago",
  },
  {
    id: 2,
    name: "Sarah Wilson",
    email: "sarah.wilson@ulb.gov",
    role: "officer",
    status: "active",
    phone: "+91 98765 43211",
    ward: "Ward 8",
    reports: 145,
    joinDate: "10/6/2023",
    avatar: "SW",
    lastActivity: "Online now",
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@email.com", 
    role: "champion",
    status: "active",
    phone: "+91 98765 43212",
    ward: "Ward 22",
    reports: 78,
    joinDate: "20/8/2023",
    avatar: "MJ",
    lastActivity: "1 day ago",
  },
  {
    id: 4,
    name: "Emma Davis",
    email: "emma.davis@ulb.gov",
    role: "admin",
    status: "active",
    phone: "+91 98765 43213",
    ward: "All Wards",
    reports: 0,
    joinDate: "05/3/2023",
    avatar: "ED",
    lastActivity: "5 minutes ago",
  },
  {
    id: 5,
    name: "Robert Smith",
    email: "robert.smith@email.com",
    role: "citizen",
    status: "inactive",
    phone: "+91 98765 43214",
    ward: "Ward 12",
    reports: 3,
    joinDate: "28/12/2023",
    avatar: "RS",
    lastActivity: "1 week ago",
  },
];

export default function Users() {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredUsers = users.filter(user => {
    const matchesSearch = searchQuery === "" || 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.ward.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "citizen":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200"><User className="h-3 w-3 mr-1" />Citizen</Badge>;
      case "officer":
        return <Badge className="bg-blue-500 text-white"><Shield className="h-3 w-3 mr-1" />Officer</Badge>;
      case "champion":
        return <Badge className="bg-success text-success-foreground"><Award className="h-3 w-3 mr-1" />Champion</Badge>;
      case "admin":
        return <Badge className="bg-purple-500 text-white"><UsersIcon className="h-3 w-3 mr-1" />Admin</Badge>;
      default:
        return <Badge variant="secondary">{role}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    return status === "active" 
      ? <Badge className="bg-success text-success-foreground">active</Badge>
      : <Badge variant="secondary">inactive</Badge>;
  };

  const userStats = [
    {
      title: "Total Users",
      value: "5",
      icon: UsersIcon,
      color: "bg-primary",
    },
    {
      title: "Active Users",
      value: "4", 
      icon: User,
      color: "bg-success",
    },
    {
      title: "Officers",
      value: "1",
      icon: Shield,
      color: "bg-blue-500",
    },
    {
      title: "Champions",
      value: "1",
      icon: Award,
      color: "bg-warning",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-40">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="citizen">Citizen</SelectItem>
                <SelectItem value="officer">Officer</SelectItem>
                <SelectItem value="champion">Champion</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </div>

      {/* User Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {userStats.map((stat, index) => (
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
                <p className="text-2xl font-bold text-gray-900">
                  {stat.value}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <Card key={user.id} className="hover:shadow-lg transition-all duration-300 animate-scale-in">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className={`h-12 w-12 ${
                    user.role === 'admin' ? 'bg-purple-500' :
                    user.role === 'officer' ? 'bg-blue-500' :
                    user.role === 'champion' ? 'bg-success' : 'bg-primary'
                  }`}>
                    <AvatarFallback className="text-white font-medium">
                      {user.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{user.name}</CardTitle>
                    <CardDescription>{user.email}</CardDescription>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View Profile</DropdownMenuItem>
                    <DropdownMenuItem>Edit User</DropdownMenuItem>
                    <DropdownMenuItem>Change Role</DropdownMenuItem>
                    <DropdownMenuItem>Send Message</DropdownMenuItem>
                    {user.status === "active" ? (
                      <DropdownMenuItem>Deactivate</DropdownMenuItem>
                    ) : (
                      <DropdownMenuItem>Activate</DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              
              <div className="flex items-center gap-2 mt-2">
                {getRoleBadge(user.role)}
                {getStatusBadge(user.status)}
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="h-4 w-4" />
                  <span>{user.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="h-4 w-4" />
                  <span className="truncate">{user.email}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Ward:</span>
                  <span className="font-medium ml-2">{user.ward}</span>
                </div>
                <div>
                  <span className="text-gray-500">Reports:</span>
                  <span className="font-medium ml-2">{user.reports}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Joined:</span>
                  <div className="font-medium">{user.joinDate}</div>
                </div>
                <div>
                  <span className="text-gray-500">Last Active:</span>
                  <div className="font-medium">{user.lastActivity}</div>
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t border-gray-100">
                <Button size="sm" variant="outline" className="flex-1">
                  View Profile
                </Button>
                <Button size="sm" variant="outline" className="flex-1">
                  <MessageCircle className="h-3 w-3 mr-1" />
                  Send Message
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <div className="text-gray-500">
              <UsersIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">No users found</h3>
              <p>Try adjusting your search criteria or filters.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}