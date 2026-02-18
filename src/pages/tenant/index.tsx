import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle, Store, Pencil, Trash2 } from "lucide-react";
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
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export interface TenantData {
  id: string;
  tenantName: string;
  location: string;
  joinDate: string;
  rentalFee: number;
  description: string;
  ownerName: string;
  phoneNumber: string;
}

const mockTenants: TenantData[] = [
  {
    id: "1",
    tenantName: "Warung Sate Madura",
    location: "Ground Floor - GF-12",
    joinDate: "2024-02-17",
    rentalFee: 5000000,
    description: "Warung sate dan gule madura",
    ownerName: "Pak Slamet",
    phoneNumber: "+62812345678"
  }
];

export default function TenantsPage() {
  const [tenants, setTenants] = useState<TenantData[]>(mockTenants);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedTenant, setSelectedTenant] = useState<TenantData | null>(null);
  const { toast } = useToast();

  const handleAddTenant = (newTenant: Omit<TenantData, "id">) => {
    const tenantData = {
      ...newTenant,
      id: Math.random().toString(36).substr(2, 9),
    };
    setTenants([...tenants, tenantData]);
    toast({
      title: "Success",
      description: "Tenant has been registered successfully.",
    });
  };

  const handleEditTenant = (updatedTenant: TenantData) => {
    setTenants(tenants.map(tenant => 
      tenant.id === updatedTenant.id ? updatedTenant : tenant
    ));
    setIsEditDialogOpen(false);
    setSelectedTenant(null);
    toast({
      title: "Success",
      description: "Tenant has been updated successfully.",
    });
  };

  const handleEditClick = (tenant: TenantData) => {
    setSelectedTenant(tenant);
    setIsEditDialogOpen(true);
  };

  const handleDeleteClick = (tenant: TenantData) => {
    setSelectedTenant(tenant);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedTenant) {
      setTenants(tenants.filter(tenant => tenant.id !== selectedTenant.id));
      setIsDeleteDialogOpen(false);
      setSelectedTenant(null);
      toast({
        title: "Success",
        description: "Tenant has been deleted successfully.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <Header />
      
      <main className="pt-24 pb-8 pl-72 pr-8">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-900">Tenant Management</h2>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-gold hover:bg-gold-dark text-white">
                <PlusCircle className="w-4 h-4 mr-2" />
                Register New Tenant
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Register New Tenant</DialogTitle>
              </DialogHeader>
              <TenantForm onSubmit={handleAddTenant} />
            </DialogContent>
          </Dialog>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gold-light/50">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Tenant</TableHead>
                <TableHead>Lokasi</TableHead>
                <TableHead>Tanggal Join</TableHead>
                <TableHead>Biaya Sewa</TableHead>
                <TableHead>Deskripsi Tenant</TableHead>
                <TableHead>Pemilik Tenant</TableHead>
                <TableHead>No HP Tenant</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tenants.map((tenant) => (
                <TableRow key={tenant.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Store className="w-4 h-4 text-gold" />
                      {tenant.tenantName}
                    </div>
                  </TableCell>
                  <TableCell>{tenant.location}</TableCell>
                  <TableCell>{new Date(tenant.joinDate).toLocaleDateString()}</TableCell>
                  <TableCell>
                    {new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR'
                    }).format(tenant.rentalFee)}
                  </TableCell>
                  <TableCell>{tenant.description}</TableCell>
                  <TableCell>{tenant.ownerName}</TableCell>
                  <TableCell>{tenant.phoneNumber}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end space-x-2">
                      <Button 
                        variant="outline"
                        onClick={() => handleEditClick(tenant)}
                        className="flex items-center"
                      >
                        <Pencil className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button 
                        variant="destructive"
                        onClick={() => handleDeleteClick(tenant)}
                        className="flex items-center"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Tenant</DialogTitle>
            </DialogHeader>
            {selectedTenant && (
              <TenantForm 
                onSubmit={(data) => handleEditTenant({ ...data, id: selectedTenant.id })}
                initialData={selectedTenant}
              />
            )}
          </DialogContent>
        </Dialog>

        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure you want to delete this tenant?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the tenant
                {selectedTenant && ` "${selectedTenant.tenantName}"`} and remove their data from the system.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteConfirm} className="bg-red-500 hover:bg-red-600">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </main>
    </div>
  );
}

interface TenantFormProps {
  onSubmit: (data: Omit<TenantData, "id">) => void;
  initialData?: TenantData;
}

const TenantForm = ({ onSubmit, initialData }: TenantFormProps) => {
  const [formData, setFormData] = useState({
    tenantName: initialData?.tenantName || "",
    location: initialData?.location || "",
    joinDate: initialData?.joinDate || "",
    rentalFee: initialData?.rentalFee || 0,
    description: initialData?.description || "",
    ownerName: initialData?.ownerName || "",
    phoneNumber: initialData?.phoneNumber || ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rentalFee' ? parseFloat(value) : value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Nama Tenant</label>
        <input
          type="text"
          name="tenantName"
          value={formData.tenantName}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-1">Lokasi</label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Tanggal Join</label>
        <input
          type="date"
          name="joinDate"
          value={formData.joinDate}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Biaya Sewa</label>
        <input
          type="number"
          name="rentalFee"
          value={formData.rentalFee}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Deskripsi Tenant</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Pemilik Tenant</label>
        <input
          type="text"
          name="ownerName"
          value={formData.ownerName}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">No HP Tenant</label>
        <input
          type="tel"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
      </div>

      <Button type="submit" className="w-full">
        {initialData ? 'Update' : 'Submit'}
      </Button>
    </form>
  );
};