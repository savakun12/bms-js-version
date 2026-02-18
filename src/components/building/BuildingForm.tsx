
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Building {
  id: string;
  name: string;
  address: string;
  totalFloors: number;
  units: any[];
}

interface BuildingFormProps {
  building?: Building;
  onSubmit: (building: any) => void;
}

export function BuildingForm({ building, onSubmit }: BuildingFormProps) {
  const [formData, setFormData] = useState({
    name: building?.name || "",
    address: building?.address || "",
    totalFloors: building?.totalFloors || 1,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (building) {
      onSubmit({ ...building, ...formData });
    } else {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Building Name</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="address">Address</Label>
        <Input
          id="address"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="totalFloors">Total Floors</Label>
        <Input
          id="totalFloors"
          type="number"
          min="1"
          value={formData.totalFloors}
          onChange={(e) => setFormData({ ...formData, totalFloors: parseInt(e.target.value) })}
          required
        />
      </div>

      <Button type="submit" className="w-full bg-gold hover:bg-gold-dark">
        {building ? "Update" : "Create"} Building
      </Button>
    </form>
  );
}
