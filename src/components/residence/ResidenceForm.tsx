
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Residence {
  id: string;
  name: string;
  gender: "male" | "female";
  buildingName: string;
  unitNumber: string;
  unitSize: number;
}

interface ResidenceFormProps {
  residence?: Residence;
  onSubmit: (residence: any) => void;
}

// Mock data untuk building dan unit
const mockBuildings = [
  { name: "Tower A", units: ["A-101", "A-102", "A-103"] },
  { name: "Tower B", units: ["B-101", "B-102", "B-103"] },
];

export function ResidenceForm({ residence, onSubmit }: ResidenceFormProps) {
  const [formData, setFormData] = useState({
    name: residence?.name || "",
    gender: residence?.gender || "male",
    buildingName: residence?.buildingName || "",
    unitNumber: residence?.unitNumber || "",
    unitSize: residence?.unitSize || 0,
  });

  const [selectedBuilding, setSelectedBuilding] = useState(residence?.buildingName || "");

  const availableUnits = mockBuildings.find(b => b.name === selectedBuilding)?.units || [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (residence) {
      onSubmit({ ...formData, id: residence.id });
    } else {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="gender">Gender</Label>
        <Select
          value={formData.gender}
          onValueChange={(value: "male" | "female") => 
            setFormData({ ...formData, gender: value })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="male">Male</SelectItem>
            <SelectItem value="female">Female</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="building">Building</Label>
        <Select
          value={formData.buildingName}
          onValueChange={(value) => {
            setSelectedBuilding(value);
            setFormData({ 
              ...formData, 
              buildingName: value,
              unitNumber: "" // Reset unit when building changes
            });
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select building" />
          </SelectTrigger>
          <SelectContent>
            {mockBuildings.map((building) => (
              <SelectItem key={building.name} value={building.name}>
                {building.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="unit">Unit Number</Label>
        <Select
          value={formData.unitNumber}
          onValueChange={(value) => 
            setFormData({ ...formData, unitNumber: value })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select unit" />
          </SelectTrigger>
          <SelectContent>
            {availableUnits.map((unit) => (
              <SelectItem key={unit} value={unit}>
                {unit}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="unitSize">Unit Size (m²)</Label>
        <Input
          id="unitSize"
          type="number"
          min="0"
          value={formData.unitSize}
          onChange={(e) => setFormData({ ...formData, unitSize: parseInt(e.target.value) })}
          required
        />
      </div>

      <Button type="submit" className="w-full bg-gold hover:bg-gold-dark">
        {residence ? "Update" : "Add"} Resident
      </Button>
    </form>
  );
}
