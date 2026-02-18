
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle, ChevronDown, ChevronRight, Building2, Pencil, Trash2 } from "lucide-react";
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
import { BuildingForm } from "@/components/building/BuildingForm";
import { UnitForm } from "@/components/building/UnitForm";

interface Unit {
  id: string;
  number: string;
  floor: number;
  size: number;
  type: "studio" | "1BR" | "2BR" | "3BR" | "penthouse";
  status: "vacant" | "occupied";
}

interface Building {
  id: string;
  name: string;
  address: string;
  totalFloors: number;
  units: Unit[];
}

const mockBuildings: Building[] = [
  {
    id: "1",
    name: "Tower A",
    address: "123 Main Street",
    totalFloors: 20,
    units: [
      { id: "1-1", number: "A-101", floor: 1, size: 45, type: "1BR", status: "occupied" },
      { id: "1-2", number: "A-102", floor: 1, size: 65, type: "2BR", status: "vacant" },
    ],
  },
];

export default function BuildingPage() {
  const [buildings, setBuildings] = useState<Building[]>(mockBuildings);
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [expandedBuildings, setExpandedBuildings] = useState<string[]>([]);
  const [isUnitModalOpen, setIsUnitModalOpen] = useState(false);
  const [selectedBuildingForUnit, setSelectedBuildingForUnit] = useState<string | null>(null);

  const toggleBuilding = (buildingId: string) => {
    setExpandedBuildings(prev => 
      prev.includes(buildingId) 
        ? prev.filter(id => id !== buildingId)
        : [...prev, buildingId]
    );
  };

  const handleAddBuilding = (newBuilding: Omit<Building, "id" | "units">) => {
    const building = {
      ...newBuilding,
      id: Math.random().toString(36).substr(2, 9),
      units: [],
    };
    setBuildings([...buildings, building]);
  };

  const handleUpdateBuilding = (updatedBuilding: Building) => {
    setBuildings(buildings.map(building => 
      building.id === updatedBuilding.id ? updatedBuilding : building
    ));
    setSelectedBuilding(null);
  };

  const handleDeleteBuilding = (buildingId: string) => {
    setBuildings(buildings.filter(building => building.id !== buildingId));
  };

  const handleAddUnit = (buildingId: string, newUnit: Omit<Unit, "id">) => {
    setBuildings(buildings.map(building => {
      if (building.id === buildingId) {
        return {
          ...building,
          units: [...building.units, { ...newUnit, id: Math.random().toString(36).substr(2, 9) }],
        };
      }
      return building;
    }));
    setIsUnitModalOpen(false);
  };

  const handleDeleteUnit = (buildingId: string, unitId: string) => {
    setBuildings(buildings.map(building => {
      if (building.id === buildingId) {
        return {
          ...building,
          units: building.units.filter(unit => unit.id !== unitId),
        };
      }
      return building;
    }));
  };

  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <Header />
      
      <main className="pt-24 pb-8 pl-72 pr-8">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-900">Building Management</h2>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-gold hover:bg-gold-dark text-white">
                <PlusCircle className="w-4 h-4 mr-2" />
                Add Building
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Building</DialogTitle>
              </DialogHeader>
              <BuildingForm onSubmit={handleAddBuilding} />
            </DialogContent>
          </Dialog>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gold-light/50">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[30px]"></TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Total Floors</TableHead>
                <TableHead>Total Units</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {buildings.map((building) => (
                <>
                  <TableRow key={building.id}>
                    <TableCell>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => toggleBuilding(building.id)}
                      >
                        {expandedBuildings.includes(building.id) ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </Button>
                    </TableCell>
                    <TableCell className="font-medium">
                      <div className="flex items-center">
                        <Building2 className="w-4 h-4 mr-2 text-gold" />
                        {building.name}
                      </div>
                    </TableCell>
                    <TableCell>{building.address}</TableCell>
                    <TableCell>{building.totalFloors}</TableCell>
                    <TableCell>{building.units.length} units</TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => setSelectedBuilding(building)}
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Edit Building</DialogTitle>
                          </DialogHeader>
                          <BuildingForm 
                            building={building} 
                            onSubmit={handleUpdateBuilding} 
                          />
                        </DialogContent>
                      </Dialog>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteBuilding(building.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </TableCell>
                  </TableRow>
                  {expandedBuildings.includes(building.id) && (
                    <>
                      <TableRow>
                        <TableCell colSpan={6} className="bg-cream/50">
                          <div className="py-2 px-4">
                            <div className="flex justify-between items-center mb-4">
                              <h3 className="text-sm font-medium">Units in {building.name}</h3>
                              <Dialog open={isUnitModalOpen} onOpenChange={setIsUnitModalOpen}>
                                <DialogTrigger asChild>
                                  <Button 
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setSelectedBuildingForUnit(building.id)}
                                  >
                                    <PlusCircle className="w-4 h-4 mr-2" />
                                    Add Unit
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Add New Unit to {building.name}</DialogTitle>
                                  </DialogHeader>
                                  <UnitForm 
                                    onSubmit={(unit) => handleAddUnit(building.id, unit)} 
                                  />
                                </DialogContent>
                              </Dialog>
                            </div>
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Unit Number</TableHead>
                                  <TableHead>Floor</TableHead>
                                  <TableHead>Size (m²)</TableHead>
                                  <TableHead>Type</TableHead>
                                  <TableHead>Status</TableHead>
                                  <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {building.units.map((unit) => (
                                  <TableRow key={unit.id}>
                                    <TableCell>{unit.number}</TableCell>
                                    <TableCell>{unit.floor}</TableCell>
                                    <TableCell>{unit.size} m²</TableCell>
                                    <TableCell>{unit.type}</TableCell>
                                    <TableCell>
                                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                        unit.status === "occupied" 
                                          ? "bg-green-100 text-green-800" 
                                          : "bg-red-100 text-red-800"
                                      }`}>
                                        {unit.status}
                                      </span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => handleDeleteUnit(building.id, unit.id)}
                                      >
                                        <Trash2 className="w-4 h-4 text-red-500" />
                                      </Button>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        </TableCell>
                      </TableRow>
                    </>
                  )}
                </>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
}
