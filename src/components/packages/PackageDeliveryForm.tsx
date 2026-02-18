
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera } from "lucide-react";
import type { PackageDelivery } from "@/pages/packages";

interface PackageDeliveryFormProps {
  packageId: string;
  onSubmit: (packageId: string, delivery: PackageDelivery) => void;
}

export function PackageDeliveryForm({ packageId, onSubmit }: PackageDeliveryFormProps) {
  const [formData, setFormData] = useState<PackageDelivery>({
    deliveryDate: new Date().toISOString(),
    receiverName: "",
    proofImage: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(packageId, formData);
  };

  const handleImageCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setFormData({ ...formData, proofImage: imageUrl });
    }
  };

  const handleDateTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const datetime = new Date(e.target.value).toISOString();
    setFormData({ ...formData, deliveryDate: datetime });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="deliveryDate">Delivery Date & Time</Label>
        <Input
          id="deliveryDate"
          type="datetime-local"
          value={new Date(formData.deliveryDate).toISOString().slice(0, 16)}
          onChange={handleDateTimeChange}
          required
        />
      </div>

      <div>
        <Label htmlFor="receiverName">Receiver Name</Label>
        <Input
          id="receiverName"
          value={formData.receiverName}
          onChange={(e) => setFormData({ ...formData, receiverName: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="proofImage">Proof of Delivery</Label>
        <div className="mt-2 flex items-center gap-4">
          <Input
            id="proofImage"
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleImageCapture}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => document.getElementById("proofImage")?.click()}
          >
            <Camera className="w-4 h-4 mr-2" />
            Take Photo
          </Button>
          {formData.proofImage && (
            <img
              src={formData.proofImage}
              alt="Delivery proof"
              className="w-24 h-24 object-cover rounded"
            />
          )}
        </div>
      </div>

      <Button type="submit" className="w-full bg-gold hover:bg-gold-dark">
        Complete Delivery
      </Button>
    </form>
  );
}
