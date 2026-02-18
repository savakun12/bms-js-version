
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle, Pencil, Trash2, Clock } from "lucide-react";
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
import { TicketForm } from "@/components/tickets/TicketForm";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { useToast } from "@/components/ui/use-toast";

export type TicketStatus = 
  | "Open"
  | "Cancel"
  | "Assigned"
  | "On Process"
  | "Ready to closed"
  | "Closed";

export type TicketCategory = 
  | "Maintenance"
  | "Facility"
  | "Security"
  | "Cleaning"
  | "Others";

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  createdAt: Date;
  status: TicketStatus;
  residentName: string;
  assignedTo?: string;
  estimatedDuration?: string;
}

const mockTickets: Ticket[] = [
  {
    id: "1",
    title: "AC tidak dingin",
    description: "AC di ruang tamu tidak dingin sejak kemarin",
    category: "Maintenance",
    createdAt: new Date(),
    status: "Open",
    residentName: "John Doe",
  },
];

const getStatusColor = (status: TicketStatus) => {
  const colors = {
    "Open": "bg-blue-100 text-blue-800",
    "Cancel": "bg-red-100 text-red-800",
    "Assigned": "bg-purple-100 text-purple-800",
    "On Process": "bg-yellow-100 text-yellow-800",
    "Ready to closed": "bg-green-100 text-green-800",
    "Closed": "bg-gray-100 text-gray-800",
  };
  return colors[status];
};

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const { toast } = useToast();

  const handleAddTicket = (newTicket: Omit<Ticket, "id" | "createdAt" | "status">) => {
    const ticket = {
      ...newTicket,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      status: "Open" as TicketStatus,
    };
    setTickets([...tickets, ticket]);
    toast({
      title: "Success",
      description: "Ticket has been created successfully.",
    });
  };

  const handleUpdateTicket = (updatedTicket: Ticket) => {
    setTickets(tickets.map(ticket => 
      ticket.id === updatedTicket.id ? updatedTicket : ticket
    ));
    setSelectedTicket(null);
    toast({
      title: "Success",
      description: "Ticket has been updated successfully.",
    });
  };

  const handleDeleteTicket = (ticketId: string) => {
    setTickets(tickets.filter(ticket => ticket.id !== ticketId));
    toast({
      title: "Success",
      description: "Ticket has been deleted successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <Header />
      
      <main className="pt-24 pb-8 pl-72 pr-8">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-900">Ticket Management</h2>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-gold hover:bg-gold-dark text-white">
                <PlusCircle className="w-4 h-4 mr-2" />
                Create New Ticket
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Ticket</DialogTitle>
              </DialogHeader>
              <TicketForm onSubmit={handleAddTicket} />
            </DialogContent>
          </Dialog>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gold-light/50">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Resident</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.map((ticket) => (
                <TableRow key={ticket.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{ticket.title}</p>
                      <p className="text-sm text-gray-500">{ticket.description}</p>
                    </div>
                  </TableCell>
                  <TableCell>{ticket.category}</TableCell>
                  <TableCell>{ticket.residentName}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-gray-500" />
                      {format(ticket.createdAt, 'dd/MM/yyyy HH:mm')}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(ticket.status)}>
                      {ticket.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {ticket.assignedTo ? (
                      <div>
                        <p>{ticket.assignedTo}</p>
                        <p className="text-sm text-gray-500">
                          {ticket.estimatedDuration} hours estimated
                        </p>
                      </div>
                    ) : "-"}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="ghost" 
                          className="hover:bg-blue-50"
                          onClick={() => setSelectedTicket(ticket)}
                        >
                          <Pencil className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Edit Ticket</DialogTitle>
                        </DialogHeader>
                        <TicketForm 
                          ticket={ticket} 
                          onSubmit={handleUpdateTicket}
                        />
                      </DialogContent>
                    </Dialog>

                    {!ticket.assignedTo && ticket.status === "Open" && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline"
                            className="hover:bg-blue-50"
                            onClick={() => setSelectedTicket(ticket)}
                          >
                            <PlusCircle className="w-4 h-4 mr-2" />
                            Assign
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Assign Ticket</DialogTitle>
                          </DialogHeader>
                          <TicketForm 
                            ticket={ticket} 
                            onSubmit={handleUpdateTicket}
                          />
                        </DialogContent>
                      </Dialog>
                    )}

                    <Button
                      variant="destructive"
                      className="hover:bg-red-50"
                      onClick={() => handleDeleteTicket(ticket.id)}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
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
