
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import type { Facility } from "@/pages/facilities";

interface FacilityFormProps {
  facility?: Facility;
  onSubmit: (facility: any) => void;
}

export function FacilityForm({ facility, onSubmit }: FacilityFormProps) {
  const [formData, setFormData] = useState({
    name: facility?.name || "",
    requiresBooking: facility?.requiresBooking || false,
    operatingHours: facility?.operatingHours || {
      start: "06:00",
      end: "22:00"
    },
    bookingSlots: facility?.bookingSlots || [],
    termsAndConditions: facility?.termsAndConditions || "",
    capacity: facility?.capacity || 1,
    images: facility?.images || [],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (facility) {
      onSubmit({ ...facility, ...formData });
    } else {
      onSubmit(formData);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      // In a real app, you would upload these files to a server
      // For now, we'll just use the file names
      const newImages = Array.from(files).map(file => URL.createObjectURL(file));
      setFormData({ ...formData, images: [...formData.images, ...newImages] });
    }
  };

  const removeImage = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: newImages });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="name">Facility Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="requiresBooking" className="flex items-center space-x-2">
              <span>Requires Booking</span>
              <Switch
                id="requiresBooking"
                checked={formData.requiresBooking}
                onCheckedChange={(checked) => 
                  setFormData({ ...formData, requiresBooking: checked })
                }
              />
            </Label>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="operatingStart">Operating Hours Start</Label>
              <Input
                id="operatingStart"
                type="time"
                value={formData.operatingHours.start}
                onChange={(e) => setFormData({
                  ...formData,
                  operatingHours: { ...formData.operatingHours, start: e.target.value }
                })}
                required
              />
            </div>
            <div>
              <Label htmlFor="operatingEnd">Operating Hours End</Label>
              <Input
                id="operatingEnd"
                type="time"
                value={formData.operatingHours.end}
                onChange={(e) => setFormData({
                  ...formData,
                  operatingHours: { ...formData.operatingHours, end: e.target.value }
                })}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="capacity">Capacity (people)</Label>
            <Input
              id="capacity"
              type="number"
              min="1"
              value={formData.capacity}
              onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
              required
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="termsAndConditions">Terms and Conditions</Label>
            <Textarea
              id="termsAndConditions"
              value={formData.termsAndConditions}
              onChange={(e) => setFormData({ ...formData, termsAndConditions: e.target.value })}
              className="h-32"
              required
            />
          </div>

          <div>
            <Label htmlFor="images">Facility Images</Label>
            <Input
              id="images"
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="mb-4"
            />
            <div className="grid grid-cols-3 gap-4">
              {formData.images.map((image, index) => (
                <div key={index} className="relative group">
                  <img
                    src={image}
                    alt={`Facility ${index + 1}`}
                    className="w-full h-32 object-cover rounded-md"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {formData.requiresBooking && (
        <div>
          <Label>Booking Slots</Label>
          <div className="grid grid-cols-2 gap-4 mt-2">
            {formData.bookingSlots.map((slot, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Input
                  type="time"
                  value={slot.start}
                  onChange={(e) => {
                    const newSlots = [...formData.bookingSlots];
                    newSlots[index] = { ...slot, start: e.target.value };
                    setFormData({ ...formData, bookingSlots: newSlots });
                  }}
                />
                <span>-</span>
                <Input
                  type="time"
                  value={slot.end}
                  onChange={(e) => {
                    const newSlots = [...formData.bookingSlots];
                    newSlots[index] = { ...slot, end: e.target.value };
                    setFormData({ ...formData, bookingSlots: newSlots });
                  }}
                />
                <Button
                  type="button"
                  variant="ghost"
                  className="text-red-500"
                  onClick={() => {
                    const newSlots = formData.bookingSlots.filter((_, i) => i !== index);
                    setFormData({ ...formData, bookingSlots: newSlots });
                  }}
                >
                  ×
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setFormData({
                  ...formData,
                  bookingSlots: [
                    ...formData.bookingSlots,
                    { start: "09:00", end: "10:00" }
                  ]
                });
              }}
            >
              Add Booking Slot
            </Button>
          </div>
        </div>
      )}

      <Button type="submit" className="w-full bg-gold hover:bg-gold-dark">
        {facility ? "Update" : "Create"} Facility
      </Button>
    </form>
  );
}
