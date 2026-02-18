
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Community, CommunityCategory } from "@/pages/community";

interface CommunityFormProps {
  community?: Community;
  onSubmit: (community: any) => void;
}

const categories: CommunityCategory[] = [
  "Sports",
  "Education",
  "Arts",
  "Social",
  "Others"
];

export function CommunityForm({ community, onSubmit }: CommunityFormProps) {
  const [formData, setFormData] = useState({
    name: community?.name || "",
    category: community?.category || "Others",
    description: community?.description || "",
    image: community?.image || "",
    coordinators: community?.coordinators || [{ name: "", phone: "", unitNumber: "" }],
    participants: community?.participants || [{ name: "", phone: "", unitNumber: "" }]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (community) {
      onSubmit({ ...community, ...formData });
    } else {
      onSubmit(formData);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setFormData({ ...formData, image: imageUrl });
    }
  };

  const addCoordinator = () => {
    setFormData({
      ...formData,
      coordinators: [...formData.coordinators, { name: "", phone: "", unitNumber: "" }]
    });
  };

  const removeCoordinator = (index: number) => {
    setFormData({
      ...formData,
      coordinators: formData.coordinators.filter((_, i) => i !== index)
    });
  };

  const updateCoordinator = (index: number, field: keyof typeof formData.coordinators[0], value: string) => {
    const newCoordinators = [...formData.coordinators];
    newCoordinators[index] = { ...newCoordinators[index], [field]: value };
    setFormData({ ...formData, coordinators: newCoordinators });
  };

  const addParticipant = () => {
    setFormData({
      ...formData,
      participants: [...formData.participants, { name: "", phone: "", unitNumber: "" }]
    });
  };

  const removeParticipant = (index: number) => {
    setFormData({
      ...formData,
      participants: formData.participants.filter((_, i) => i !== index)
    });
  };

  const updateParticipant = (index: number, field: keyof typeof formData.participants[0], value: string) => {
    const newParticipants = [...formData.participants];
    newParticipants[index] = { ...newParticipants[index], [field]: value };
    setFormData({ ...formData, participants: newParticipants });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="name">Community Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="category">Category</Label>
            <Select
              value={formData.category}
              onValueChange={(value: CommunityCategory) => 
                setFormData({ ...formData, category: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="h-32"
              required
            />
          </div>

          <div>
            <Label htmlFor="image">Community Image</Label>
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="mb-2"
            />
            {formData.image && (
              <img
                src={formData.image}
                alt="Preview"
                className="w-32 h-32 object-cover rounded-md"
              />
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <Label>Coordinators</Label>
              <Button type="button" variant="outline" onClick={addCoordinator}>
                Add Coordinator
              </Button>
            </div>
            <div className="space-y-4">
              {formData.coordinators.map((coordinator, index) => (
                <div key={index} className="grid grid-cols-3 gap-2 items-start">
                  <Input
                    placeholder="Name"
                    value={coordinator.name}
                    onChange={(e) => updateCoordinator(index, "name", e.target.value)}
                    required
                  />
                  <Input
                    placeholder="Phone"
                    value={coordinator.phone}
                    onChange={(e) => updateCoordinator(index, "phone", e.target.value)}
                    required
                  />
                  <div className="flex gap-2">
                    <Input
                      placeholder="Unit"
                      value={coordinator.unitNumber}
                      onChange={(e) => updateCoordinator(index, "unitNumber", e.target.value)}
                      required
                    />
                    {index > 0 && (
                      <Button
                        type="button"
                        variant="ghost"
                        className="text-red-500"
                        onClick={() => removeCoordinator(index)}
                      >
                        ×
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <Label>Participants</Label>
              <Button type="button" variant="outline" onClick={addParticipant}>
                Add Participant
              </Button>
            </div>
            <div className="space-y-4">
              {formData.participants.map((participant, index) => (
                <div key={index} className="grid grid-cols-3 gap-2 items-start">
                  <Input
                    placeholder="Name"
                    value={participant.name}
                    onChange={(e) => updateParticipant(index, "name", e.target.value)}
                    required
                  />
                  <Input
                    placeholder="Phone"
                    value={participant.phone}
                    onChange={(e) => updateParticipant(index, "phone", e.target.value)}
                    required
                  />
                  <div className="flex gap-2">
                    <Input
                      placeholder="Unit"
                      value={participant.unitNumber}
                      onChange={(e) => updateParticipant(index, "unitNumber", e.target.value)}
                      required
                    />
                    {index > 0 && (
                      <Button
                        type="button"
                        variant="ghost"
                        className="text-red-500"
                        onClick={() => removeParticipant(index)}
                      >
                        ×
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Button type="submit" className="w-full bg-gold hover:bg-gold-dark">
        {community ? "Update" : "Create"} Community
      </Button>
    </form>
  );
}
