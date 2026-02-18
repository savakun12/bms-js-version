
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PackageData } from "@/pages/packages";
import { Camera } from "lucide-react";

interface PackageFormProps {
  onSubmit: (packageData: Omit<PackageData, "id" | "status">) => void;
}

export function PackageForm({ onSubmit }: PackageFormProps) {
  const [formData, setFormData] = useState({
    ownerName: "",
    building: "",
    unitNumber: "",
    packageImage: "",
    receivedDate: new Date().toISOString(),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleImageCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setFormData({ ...formData, packageImage: imageUrl });
    }
  };

  const handleDateTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const datetime = new Date(e.target.value).toISOString();
    setFormData({ ...formData, receivedDate: datetime });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="ownerName">Owner Name</Label>
        <Input
          id="ownerName"
          value={formData.ownerName}
          onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="building">Building</Label>
        <Input
          id="building"
          value={formData.building}
          onChange={(e) => setFormData({ ...formData, building: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="unitNumber">Unit Number</Label>
        <Input
          id="unitNumber"
          value={formData.unitNumber}
          onChange={(e) => setFormData({ ...formData, unitNumber: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="receivedDate">Received Date & Time</Label>
        <Input
          id="receivedDate"
          type="datetime-local"
          value={new Date(formData.receivedDate).toISOString().slice(0, 16)}
          onChange={handleDateTimeChange}
          required
        />
      </div>

      <div>
        <Label htmlFor="packageImage">Package Image</Label>
        <div className="mt-2 flex items-center gap-4">
          <Input
            id="packageImage"
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleImageCapture}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => document.getElementById("packageImage")?.click()}
          >
            <Camera className="w-4 h-4 mr-2" />
            Take Photo
          </Button>
          {formData.packageImage && (
            <img
              src={formData.packageImage}
              alt="Package preview"
              className="w-24 h-24 object-cover rounded"
            />
          )}
        </div>
      </div>

      <Button type="submit" className="w-full bg-gold hover:bg-gold-dark">
        Register Package
      </Button>
    </form>
  );
}
