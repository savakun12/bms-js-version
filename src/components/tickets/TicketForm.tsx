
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
import { Textarea } from "@/components/ui/textarea";
import type { Ticket, TicketStatus, TicketCategory } from "@/pages/tickets";

interface TicketFormProps {
  ticket?: Ticket;
  onSubmit: (ticket: any) => void;
}

const TICKET_CATEGORIES: TicketCategory[] = [
  "Maintenance",
  "Facility",
  "Security",
  "Cleaning",
  "Others",
];

const TICKET_STATUSES: TicketStatus[] = [
  "Open",
  "Cancel",
  "Assigned",
  "On Process",
  "Ready to closed",
  "Closed",
];

// Simulasi data user dari master user
const masterUsers = [
  { id: "1", name: "John Smith", role: "Maintenance" },
  { id: "2", name: "Jane Doe", role: "Facility" },
  { id: "3", name: "Mike Brown", role: "Security" },
  { id: "4", name: "Sarah Wilson", role: "Cleaning" },
];

export function TicketForm({ ticket, onSubmit }: TicketFormProps) {
  const [formData, setFormData] = useState({
    title: ticket?.title || "",
    description: ticket?.description || "",
    category: ticket?.category || "Maintenance",
    status: ticket?.status || "Open",
    residentName: ticket?.residentName || "John Doe",
    assignedTo: ticket?.assignedTo || null,
    estimatedDuration: ticket?.estimatedDuration || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ticket) {
      onSubmit({ ...ticket, ...formData });
    } else {
      onSubmit(formData);
    }
  };

  // Filter user berdasarkan kategori tiket
  const filteredUsers = masterUsers.filter(user => 
    user.role.toLowerCase() === formData.category.toLowerCase()
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="category">Category</Label>
        <Select
          value={formData.category}
          onValueChange={(value: TicketCategory) => 
            setFormData({ 
              ...formData, 
              category: value,
              assignedTo: null // Reset assigned user when category changes
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {TICKET_CATEGORIES.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {ticket && (
        <>
          <div>
            <Label htmlFor="status">Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value: TicketStatus) => 
                setFormData({ ...formData, status: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {TICKET_STATUSES.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="assignedTo">Assign To</Label>
            <Select
              value={formData.assignedTo || "unassigned"}
              onValueChange={(value) => {
                const isUnassigned = value === "unassigned";
                setFormData({ 
                  ...formData, 
                  assignedTo: isUnassigned ? null : value,
                  status: !isUnassigned ? "Assigned" : formData.status 
                });
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select staff" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="unassigned">Unassigned</SelectItem>
                {filteredUsers.map((user) => (
                  <SelectItem key={user.id} value={user.name}>
                    {user.name} - {user.role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {formData.assignedTo && (
            <div>
              <Label htmlFor="estimatedDuration">Estimated Duration (hours)</Label>
              <Input
                id="estimatedDuration"
                type="number"
                min="1"
                value={formData.estimatedDuration}
                onChange={(e) => setFormData({ ...formData, estimatedDuration: e.target.value })}
                placeholder="Enter estimated hours"
                required={!!formData.assignedTo}
              />
            </div>
          )}
        </>
      )}

      <Button type="submit" className="w-full bg-gold hover:bg-gold-dark">
        {ticket ? "Update" : "Create"} Ticket
      </Button>
    </form>
  );
}
