import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle, Package, QrCode, Camera } from "lucide-react";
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
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { PackageForm } from "@/components/packages/PackageForm";
import { PackageDeliveryForm } from "@/components/packages/PackageDeliveryForm";
import QRScanner from "@/components/packages/QRScanner";

export type PackageStatus = "pending" | "delivered";

export interface PackageDelivery {
  deliveryDate: string;
  receiverName: string;
  proofImage: string;
}

export interface PackageData {
  id: string;
  ownerName: string;
  building: string;
  unitNumber: string;
  packageImage: string;
  status: PackageStatus;
  receivedDate: string;
  delivery?: PackageDelivery;
}

const mockPackages: PackageData[] = [
  {
    id: "1",
    ownerName: "John Doe",
    building: "Tower A",
    unitNumber: "A-101",
    packageImage: "package1.jpg",
    status: "pending",
    receivedDate: "2024-02-17T08:00:00Z"
  }
];

export default function PackagesPage() {
  const [packages, setPackages] = useState<PackageData[]>(mockPackages);
  const [selectedPackage, setSelectedPackage] = useState<PackageData | null>(null);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [qrPackageId, setQrPackageId] = useState<string | null>(null);
  const { toast } = useToast();

  const handleAddPackage = (newPackage: Omit<PackageData, "id" | "status">) => {
    const packageData = {
      ...newPackage,
      id: Math.random().toString(36).substr(2, 9),
      status: "pending" as PackageStatus,
    };
    setPackages([...packages, packageData]);
    toast({
      title: "Success",
      description: "Package has been registered successfully.",
    });
  };

  const handleDelivery = (packageId: string, deliveryData: PackageDelivery) => {
    setPackages(packages.map(pkg => 
      pkg.id === packageId 
        ? { ...pkg, status: "delivered", delivery: deliveryData }
        : pkg
    ));
    setQrPackageId(null);
    toast({
      title: "Success",
      description: "Package has been delivered successfully.",
    });
  };

  const handleQRScan = (result: string) => {
    // Assuming QR code contains unit number
    const scannedUnit = result;
    const targetPackage = packages.find(pkg => 
      pkg.id === qrPackageId && pkg.unitNumber === scannedUnit
    );

    if (targetPackage) {
      setShowQRScanner(false);
      toast({
        title: "Success",
        description: "Unit verified successfully. Please complete the delivery form.",
      });
    } else {
      toast({
        title: "Error",
        description: "Invalid QR code or unit number mismatch.",
        variant: "destructive",
      });
    }
  };

  const initiateDelivery = (packageId: string) => {
    setQrPackageId(packageId);
    setShowQRScanner(true);
  };

  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <Header />
      
      <main className="pt-24 pb-8 pl-72 pr-8">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-900">Package Management</h2>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-gold hover:bg-gold-dark text-white">
                <PlusCircle className="w-4 h-4 mr-2" />
                Register New Package
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Register New Package</DialogTitle>
              </DialogHeader>
              <PackageForm onSubmit={handleAddPackage} />
            </DialogContent>
          </Dialog>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gold-light/50">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Package</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Building & Unit</TableHead>
                <TableHead>Received Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Delivery Info</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {packages.map((pkg) => (
                <TableRow key={pkg.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <img
                        src={pkg.packageImage}
                        alt="Package"
                        className="w-10 h-10 rounded object-cover"
                      />
                      <Package className="w-4 h-4 text-gold" />
                    </div>
                  </TableCell>
                  <TableCell>{pkg.ownerName}</TableCell>
                  <TableCell>{`${pkg.building} - ${pkg.unitNumber}`}</TableCell>
                  <TableCell>{new Date(pkg.receivedDate).toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge className={pkg.status === "delivered" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                      {pkg.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {pkg.delivery && (
                      <div className="text-sm">
                        <p>Delivered: {new Date(pkg.delivery.deliveryDate).toLocaleString()}</p>
                        <p>Receiver: {pkg.delivery.receiverName}</p>
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {pkg.status === "pending" && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline"
                            onClick={() => initiateDelivery(pkg.id)}
                          >
                            <QrCode className="w-4 h-4 mr-2" />
                            Deliver Package
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Package Delivery</DialogTitle>
                          </DialogHeader>
                          {showQRScanner ? (
                            <QRScanner onScan={handleQRScan} />
                          ) : (
                            <PackageDeliveryForm
                              packageId={pkg.id}
                              onSubmit={handleDelivery}
                            />
                          )}
                        </DialogContent>
                      </Dialog>
                    )}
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
