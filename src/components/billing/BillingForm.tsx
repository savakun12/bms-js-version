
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
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";

interface Bill {
  id: string;
  documentNumber: string;
  billingDate: Date;
  residentName: string;
  buildingName: string;
  unitNumber: string;
  electricityBill: number;
  waterBill: number;
  maintenanceBill: number;
}

interface BillingFormProps {
  bill?: Bill;
  onSubmit: (bill: any) => void;
}

// Mock data untuk resident
const mockResidents = [
  { name: "John Doe", building: "Tower A", unit: "A-101" },
  { name: "Jane Smith", building: "Tower A", unit: "A-102" },
];

export function BillingForm({ bill, onSubmit }: BillingFormProps) {
  const [formData, setFormData] = useState({
    documentNumber: bill?.documentNumber || generateDocumentNumber(),
    billingDate: bill?.billingDate || new Date(),
    residentName: bill?.residentName || "",
    buildingName: bill?.buildingName || "",
    unitNumber: bill?.unitNumber || "",
    electricityBill: bill?.electricityBill || 0,
    waterBill: bill?.waterBill || 0,
    maintenanceBill: bill?.maintenanceBill || 0,
  });

  function generateDocumentNumber() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `INV/${year}/${month}/${random}`;
  }

  const handleResidentChange = (residentName: string) => {
    const resident = mockResidents.find(r => r.name === residentName);
    if (resident) {
      setFormData({
        ...formData,
        residentName: resident.name,
        buildingName: resident.building,
        unitNumber: resident.unit,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bill) {
      onSubmit({ ...formData, id: bill.id });
    } else {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="documentNumber">Document Number</Label>
          <Input
            id="documentNumber"
            value={formData.documentNumber}
            readOnly
            className="bg-gray-100"
          />
        </div>

        <div>
          <Label>Billing Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !formData.billingDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.billingDate ? (
                  format(formData.billingDate, "PPP")
                ) : (
                  <span>Pick a date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={formData.billingDate}
                onSelect={(date) => date && setFormData({ ...formData, billingDate: date })}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div>
        <Label htmlFor="resident">Resident</Label>
        <Select
          value={formData.residentName}
          onValueChange={handleResidentChange}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select resident" />
          </SelectTrigger>
          <SelectContent>
            {mockResidents.map((resident) => (
              <SelectItem key={resident.name} value={resident.name}>
                {resident.name} ({resident.building} - {resident.unit})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="electricityBill">Electricity Bill (Rp)</Label>
          <Input
            id="electricityBill"
            type="number"
            value={formData.electricityBill}
            onChange={(e) => setFormData({ 
              ...formData, 
              electricityBill: parseInt(e.target.value) || 0 
            })}
            required
          />
        </div>

        <div>
          <Label htmlFor="waterBill">Water Bill (Rp)</Label>
          <Input
            id="waterBill"
            type="number"
            value={formData.waterBill}
            onChange={(e) => setFormData({ 
              ...formData, 
              waterBill: parseInt(e.target.value) || 0 
            })}
            required
          />
        </div>

        <div>
          <Label htmlFor="maintenanceBill">Maintenance Fee - IPL (Rp)</Label>
          <Input
            id="maintenanceBill"
            type="number"
            value={formData.maintenanceBill}
            onChange={(e) => setFormData({ 
              ...formData, 
              maintenanceBill: parseInt(e.target.value) || 0 
            })}
            required
          />
        </div>
      </div>

      <div className="pt-4">
        <div className="text-right mb-4">
          <div className="text-sm text-gray-600">Total:</div>
          <div className="text-xl font-semibold">
            {new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            }).format(
              formData.electricityBill + formData.waterBill + formData.maintenanceBill
            )}
          </div>
        </div>

        <Button type="submit" className="w-full bg-gold hover:bg-gold-dark">
          {bill ? "Update" : "Create"} Bill
        </Button>
      </div>
    </form>
  );
}
