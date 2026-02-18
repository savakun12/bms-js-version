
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

interface Unit {
  id: string;
  number: string;
  floor: number;
  size: number;
  type: "studio" | "1BR" | "2BR" | "3BR" | "penthouse";
  status: "vacant" | "occupied";
}

interface UnitFormProps {
  unit?: Unit;
  onSubmit: (unit: Omit<Unit, "id">) => void;
}

export function UnitForm({ unit, onSubmit }: UnitFormProps) {
  const [formData, setFormData] = useState({
    number: unit?.number || "",
    floor: unit?.floor || 1,
    size: unit?.size || 0,
    type: unit?.type || "1BR",
    status: unit?.status || "vacant",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="number">Unit Number</Label>
        <Input
          id="number"
          value={formData.number}
          onChange={(e) => setFormData({ ...formData, number: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="floor">Floor</Label>
        <Input
          id="floor"
          type="number"
          min="1"
          value={formData.floor}
          onChange={(e) => setFormData({ ...formData, floor: parseInt(e.target.value) })}
          required
        />
      </div>

      <div>
        <Label htmlFor="size">Size (m²)</Label>
        <Input
          id="size"
          type="number"
          min="0"
          value={formData.size}
          onChange={(e) => setFormData({ ...formData, size: parseInt(e.target.value) })}
          required
        />
      </div>

      <div>
        <Label htmlFor="type">Unit Type</Label>
        <Select
          value={formData.type}
          onValueChange={(value: Unit["type"]) => setFormData({ ...formData, type: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="studio">Studio</SelectItem>
            <SelectItem value="1BR">1 Bedroom</SelectItem>
            <SelectItem value="2BR">2 Bedrooms</SelectItem>
            <SelectItem value="3BR">3 Bedrooms</SelectItem>
            <SelectItem value="penthouse">Penthouse</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="status">Status</Label>
        <Select
          value={formData.status}
          onValueChange={(value: Unit["status"]) => setFormData({ ...formData, status: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="vacant">Vacant</SelectItem>
            <SelectItem value="occupied">Occupied</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button type="submit" className="w-full bg-gold hover:bg-gold-dark">
        {unit ? "Update" : "Add"} Unit
      </Button>
    </form>
  );
}
