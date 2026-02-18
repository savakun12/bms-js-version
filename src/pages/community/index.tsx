
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle, Pencil, Trash2, Users, CheckCircle, XCircle } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { CommunityForm } from "@/components/community/CommunityForm";

export type CommunityStatus = "pending" | "approved" | "rejected";
export type CommunityCategory = "Sports" | "Education" | "Arts" | "Social" | "Others";

export interface Participant {
  name: string;
  phone: string;
  unitNumber: string;
}

export interface Coordinator {
  name: string;
  phone: string;
  unitNumber: string;
}

export interface Community {
  id: string;
  name: string;
  category: CommunityCategory;
  description: string;
  image: string;
  status: CommunityStatus;
  coordinators: Coordinator[];
  participants: Participant[];
}

const mockCommunities: Community[] = [
  {
    id: "1",
    name: "Tennis Club",
    category: "Sports",
    description: "Weekly tennis practice and friendly matches",
    image: "tennis-club.jpg",
    status: "approved",
    coordinators: [
      { name: "John Doe", phone: "+62123456789", unitNumber: "A-101" }
    ],
    participants: [
      { name: "Jane Smith", phone: "+62987654321", unitNumber: "B-202" }
    ]
  }
];

const getStatusColor = (status: CommunityStatus) => {
  const colors = {
    pending: "bg-yellow-100 text-yellow-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800"
  };
  return colors[status];
};

export default function CommunityPage() {
  const [communities, setCommunities] = useState<Community[]>(mockCommunities);
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const { toast } = useToast();

  const handleAddCommunity = (newCommunity: Omit<Community, "id" | "status">) => {
    const community = {
      ...newCommunity,
      id: Math.random().toString(36).substr(2, 9),
      status: "pending" as CommunityStatus,
    };
    setCommunities([...communities, community]);
    toast({
      title: "Success",
      description: "Community has been created and is pending approval.",
    });
  };

  const handleUpdateCommunity = (updatedCommunity: Community) => {
    setCommunities(communities.map(community => 
      community.id === updatedCommunity.id ? updatedCommunity : community
    ));
    setSelectedCommunity(null);
    toast({
      title: "Success",
      description: "Community has been updated successfully.",
    });
  };

  const handleDeleteCommunity = (communityId: string) => {
    setCommunities(communities.filter(community => community.id !== communityId));
    toast({
      title: "Success",
      description: "Community has been deleted successfully.",
    });
  };

  const handleStatusChange = (communityId: string, newStatus: CommunityStatus) => {
    setCommunities(communities.map(community => 
      community.id === communityId 
        ? { ...community, status: newStatus }
        : community
    ));
    toast({
      title: "Success",
      description: `Community has been ${newStatus}.`,
    });
  };

  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <Header />
      
      <main className="pt-24 pb-8 pl-72 pr-8">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-900">Community Management</h2>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-gold hover:bg-gold-dark text-white">
                <PlusCircle className="w-4 h-4 mr-2" />
                Create New Community
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>Create New Community</DialogTitle>
              </DialogHeader>
              <CommunityForm onSubmit={handleAddCommunity} />
            </DialogContent>
          </Dialog>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gold-light/50">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Coordinators</TableHead>
                <TableHead>Participants</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {communities.map((community) => (
                <TableRow key={community.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <img
                        src={community.image}
                        alt={community.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <span className="font-medium">{community.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{community.category}</TableCell>
                  <TableCell className="max-w-xs truncate">{community.description}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(community.status)}>
                      {community.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2 text-gray-500" />
                      {community.coordinators.length} coordinators
                    </div>
                  </TableCell>
                  <TableCell>{community.participants.length} members</TableCell>
                  <TableCell className="text-right space-x-2">
                    {community.status === "pending" && (
                      <>
                        <Button
                          variant="outline"
                          className="hover:bg-green-50"
                          onClick={() => handleStatusChange(community.id, "approved")}
                        >
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                          Approve
                        </Button>
                        <Button
                          variant="outline"
                          className="hover:bg-red-50"
                          onClick={() => handleStatusChange(community.id, "rejected")}
                        >
                          <XCircle className="w-4 h-4 mr-2 text-red-500" />
                          Reject
                        </Button>
                      </>
                    )}
                    
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="ghost" 
                          className="hover:bg-blue-50"
                          onClick={() => setSelectedCommunity(community)}
                        >
                          <Pencil className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>Edit Community</DialogTitle>
                        </DialogHeader>
                        <CommunityForm 
                          community={community} 
                          onSubmit={handleUpdateCommunity}
                        />
                      </DialogContent>
                    </Dialog>

                    <Button
                      variant="destructive"
                      className="hover:bg-red-50"
                      onClick={() => handleDeleteCommunity(community.id)}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
}
