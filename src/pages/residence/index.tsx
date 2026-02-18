
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle, Pencil, Trash2, User } from "lucide-react";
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
import { ResidenceForm } from "@/components/residence/ResidenceForm";

interface Residence {
  id: string;
  name: string;
  gender: "male" | "female";
  buildingName: string;
  unitNumber: string;
  unitSize: number;
}

const mockResidences: Residence[] = [
  {
    id: "1",
    name: "John Doe",
    gender: "male",
    buildingName: "Tower A",
    unitNumber: "A-101",
    unitSize: 45,
  },
];

export default function ResidencePage() {
  const [residences, setResidences] = useState<Residence[]>(mockResidences);
  const [selectedResidence, setSelectedResidence] = useState<Residence | null>(null);

  const handleAddResidence = (newResidence: Omit<Residence, "id">) => {
    const residence = {
      ...newResidence,
      id: Math.random().toString(36).substr(2, 9),
    };
    setResidences([...residences, residence]);
  };

  const handleUpdateResidence = (updatedResidence: Residence) => {
    setResidences(residences.map(residence => 
      residence.id === updatedResidence.id ? updatedResidence : residence
    ));
    setSelectedResidence(null);
  };

  const handleDeleteResidence = (residenceId: string) => {
    setResidences(residences.filter(residence => residence.id !== residenceId));
  };

  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <Header />
      
      <main className="pt-24 pb-8 pl-72 pr-8">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-900">Residence Management</h2>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-gold hover:bg-gold-dark text-white">
                <PlusCircle className="w-4 h-4 mr-2" />
                Add Resident
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Resident</DialogTitle>
              </DialogHeader>
              <ResidenceForm onSubmit={handleAddResidence} />
            </DialogContent>
          </Dialog>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gold-light/50">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Gender</TableHead>
                <TableHead>Building</TableHead>
                <TableHead>Unit Number</TableHead>
                <TableHead>Unit Size (m²)</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {residences.map((residence) => (
                <TableRow key={residence.id}>
                  <TableCell>
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-2 text-gold" />
                      {residence.name}
                    </div>
                  </TableCell>
                  <TableCell className="capitalize">{residence.gender}</TableCell>
                  <TableCell>{residence.buildingName}</TableCell>
                  <TableCell>{residence.unitNumber}</TableCell>
                  <TableCell>{residence.unitSize} m²</TableCell>
                  <TableCell className="text-right">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => setSelectedResidence(residence)}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit Resident</DialogTitle>
                        </DialogHeader>
                        <ResidenceForm 
                          residence={residence} 
                          onSubmit={handleUpdateResidence}
                        />
                      </DialogContent>
                    </Dialog>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteResidence(residence.id)}
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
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
