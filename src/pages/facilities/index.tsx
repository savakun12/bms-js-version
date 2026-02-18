
import { useState } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { PlusCircle, Pencil, Trash2, Clock, Users } from "lucide-react";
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
import { FacilityForm } from "@/components/facilities/FacilityForm";

export type TimeSlot = {
  start: string;
  end: string;
};

export interface Facility {
  id: string;
  name: string;
  requiresBooking: boolean;
  operatingHours: {
    start: string;
    end: string;
  };
  bookingSlots?: TimeSlot[];
  termsAndConditions: string;
  capacity: number;
  images: string[];
}

const mockFacilities: Facility[] = [
  {
    id: "1",
    name: "Tennis Court",
    requiresBooking: true,
    operatingHours: {
      start: "06:00",
      end: "22:00"
    },
    bookingSlots: [
      { start: "06:00", end: "07:00" },
      { start: "07:00", end: "08:00" },
      { start: "08:00", end: "09:00" },
    ],
    termsAndConditions: "Must wear proper tennis attire. Maximum 2 hours per booking.",
    capacity: 4,
    images: ["tennis-court-1.jpg", "tennis-court-2.jpg"]
  },
  {
    id: "2",
    name: "Swimming Pool",
    requiresBooking: false,
    operatingHours: {
      start: "06:00",
      end: "21:00"
    },
    termsAndConditions: "Must shower before entering pool. Children under 12 must be accompanied by adult.",
    capacity: 50,
    images: ["pool-1.jpg", "pool-2.jpg"]
  },
];

export default function FacilitiesPage() {
  const [facilities, setFacilities] = useState<Facility[]>(mockFacilities);
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const { toast } = useToast();

  const handleAddFacility = (newFacility: Omit<Facility, "id">) => {
    const facility = {
      ...newFacility,
      id: Math.random().toString(36).substr(2, 9),
    };
    setFacilities([...facilities, facility]);
    toast({
      title: "Success",
      description: "Facility has been created successfully.",
    });
  };

  const handleUpdateFacility = (updatedFacility: Facility) => {
    setFacilities(facilities.map(facility => 
      facility.id === updatedFacility.id ? updatedFacility : facility
    ));
    setSelectedFacility(null);
    toast({
      title: "Success",
      description: "Facility has been updated successfully.",
    });
  };

  const handleDeleteFacility = (facilityId: string) => {
    setFacilities(facilities.filter(facility => facility.id !== facilityId));
    toast({
      title: "Success",
      description: "Facility has been deleted successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <Header />
      
      <main className="pt-24 pb-8 pl-72 pr-8">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-900">Facility Management</h2>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-gold hover:bg-gold-dark text-white">
                <PlusCircle className="w-4 h-4 mr-2" />
                Add New Facility
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>Add New Facility</DialogTitle>
              </DialogHeader>
              <FacilityForm onSubmit={handleAddFacility} />
            </DialogContent>
          </Dialog>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gold-light/50">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Booking Required</TableHead>
                <TableHead>Operating Hours</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Images</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {facilities.map((facility) => (
                <TableRow key={facility.id}>
                  <TableCell className="font-medium">{facility.name}</TableCell>
                  <TableCell>
                    <Badge variant={facility.requiresBooking ? "default" : "secondary"}>
                      {facility.requiresBooking ? "Required" : "Not Required"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-gray-500" />
                      {facility.operatingHours.start} - {facility.operatingHours.end}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2 text-gray-500" />
                      {facility.capacity} people
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {facility.images.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`${facility.name} ${index + 1}`}
                          className="w-12 h-12 object-cover rounded-md"
                        />
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="ghost" 
                          className="hover:bg-blue-50"
                          onClick={() => setSelectedFacility(facility)}
                        >
                          <Pencil className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>Edit Facility</DialogTitle>
                        </DialogHeader>
                        <FacilityForm 
                          facility={facility} 
                          onSubmit={handleUpdateFacility}
                        />
                      </DialogContent>
                    </Dialog>

                    <Button
                      variant="destructive"
                      className="hover:bg-red-50"
                      onClick={() => handleDeleteFacility(facility.id)}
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
