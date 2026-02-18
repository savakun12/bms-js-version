
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle, Pencil, Trash2, Printer, Receipt, Upload, Download } from "lucide-react";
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
import { BillingForm } from "@/components/billing/BillingForm";
import { format } from "date-fns";
import * as XLSX from 'xlsx';
import { useToast } from "@/components/ui/use-toast";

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

const mockBills: Bill[] = [
  {
    id: "1",
    documentNumber: "INV/2024/03/001",
    billingDate: new Date(),
    residentName: "John Doe",
    buildingName: "Tower A",
    unitNumber: "A-101",
    electricityBill: 500000,
    waterBill: 200000,
    maintenanceBill: 300000,
  },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function BillingPage() {
  const [bills, setBills] = useState<Bill[]>(mockBills);
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleAddBill = (newBill: Omit<Bill, "id">) => {
    const bill = {
      ...newBill,
      id: Math.random().toString(36).substr(2, 9),
    };
    setBills([...bills, bill]);
  };

  const handleUpdateBill = (updatedBill: Bill) => {
    setBills(bills.map(bill => 
      bill.id === updatedBill.id ? updatedBill : bill
    ));
    setSelectedBill(null);
  };

  const handleDeleteBill = (billId: string) => {
    setBills(bills.filter(bill => bill.id !== billId));
  };

  const handlePrintBill = (bill: Bill) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Invoice ${bill.documentNumber}</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              .header { text-align: center; margin-bottom: 30px; }
              .info { margin-bottom: 20px; }
              .info-grid { display: grid; grid-template-columns: 150px auto; gap: 10px; }
              .bill-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
              .bill-table th, .bill-table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
              .total { text-align: right; margin-top: 20px; font-weight: bold; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>INVOICE</h1>
              <p>${bill.documentNumber}</p>
            </div>
            
            <div class="info">
              <div class="info-grid">
                <div>Date:</div>
                <div>${format(bill.billingDate, 'dd MMMM yyyy')}</div>
                <div>Resident Name:</div>
                <div>${bill.residentName}</div>
                <div>Building & Unit:</div>
                <div>${bill.buildingName} - ${bill.unitNumber}</div>
              </div>
            </div>

            <table class="bill-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Electricity Bill</td>
                  <td>${formatCurrency(bill.electricityBill)}</td>
                </tr>
                <tr>
                  <td>Water Bill</td>
                  <td>${formatCurrency(bill.waterBill)}</td>
                </tr>
                <tr>
                  <td>Maintenance Fee (IPL)</td>
                  <td>${formatCurrency(bill.maintenanceBill)}</td>
                </tr>
              </tbody>
            </table>

            <div class="total">
              Total: ${formatCurrency(
                bill.electricityBill + bill.waterBill + bill.maintenanceBill
              )}
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: 'array' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet);

          const newBills: Omit<Bill, "id">[] = jsonData.map((row: any) => ({
            documentNumber: generateDocumentNumber(),
            billingDate: new Date(),
            residentName: row['Resident Name'] || '',
            buildingName: row['Building'] || '',
            unitNumber: row['Unit Number'] || '',
            electricityBill: Number(row['Electricity Bill']) || 0,
            waterBill: Number(row['Water Bill']) || 0,
            maintenanceBill: Number(row['Maintenance Bill']) || 0,
          }));

          const billsWithIds = newBills.map(bill => ({
            ...bill,
            id: Math.random().toString(36).substr(2, 9),
          }));

          setBills(prev => [...prev, ...billsWithIds]);
          
          toast({
            title: "Success",
            description: `${billsWithIds.length} bills have been imported successfully.`,
          });
        } catch (error) {
          toast({
            title: "Error",
            description: "Failed to parse Excel file. Please check the format.",
            variant: "destructive",
          });
        }
      };
      reader.readAsArrayBuffer(file);
    }
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDownloadTemplate = () => {
    const template = [
      {
        'Resident Name': 'John Doe',
        'Building': 'Tower A',
        'Unit Number': 'A-101',
        'Electricity Bill': 500000,
        'Water Bill': 200000,
        'Maintenance Bill': 300000,
      }
    ];
    
    const ws = XLSX.utils.json_to_sheet(template);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Template");
    XLSX.writeFile(wb, "billing-template.xlsx");
  };

  function generateDocumentNumber() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `INV/${year}/${month}/${random}`;
  }

  return (
    <div className="min-h-screen bg-cream">
      <Sidebar />
      <Header />
      
      <main className="pt-24 pb-8 pl-72 pr-8">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-900">Billing Management</h2>
          <div className="flex gap-2">
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".xlsx,.xls"
              onChange={handleFileUpload}
            />
            <Button
              variant="outline"
              className="gap-2"
              onClick={handleDownloadTemplate}
            >
              <Download className="w-4 h-4" />
              Download Template
            </Button>
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-4 h-4" />
              Upload Bills
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-gold hover:bg-gold-dark text-white">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Create New Bill
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create New Bill</DialogTitle>
                </DialogHeader>
                <BillingForm onSubmit={handleAddBill} />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gold-light/50">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Document No.</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Resident</TableHead>
                <TableHead>Unit</TableHead>
                <TableHead>Electricity</TableHead>
                <TableHead>Water</TableHead>
                <TableHead>IPL</TableHead>
                <TableHead>Total</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bills.map((bill) => (
                <TableRow key={bill.id}>
                  <TableCell>
                    <div className="flex items-center">
                      <Receipt className="w-4 h-4 mr-2 text-gold" />
                      {bill.documentNumber}
                    </div>
                  </TableCell>
                  <TableCell>{format(bill.billingDate, 'dd/MM/yyyy')}</TableCell>
                  <TableCell>{bill.residentName}</TableCell>
                  <TableCell>{bill.buildingName} - {bill.unitNumber}</TableCell>
                  <TableCell>{formatCurrency(bill.electricityBill)}</TableCell>
                  <TableCell>{formatCurrency(bill.waterBill)}</TableCell>
                  <TableCell>{formatCurrency(bill.maintenanceBill)}</TableCell>
                  <TableCell className="font-medium">
                    {formatCurrency(
                      bill.electricityBill + bill.waterBill + bill.maintenanceBill
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handlePrintBill(bill)}
                    >
                      <Printer className="w-4 h-4 text-blue-500" />
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => setSelectedBill(bill)}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Edit Bill</DialogTitle>
                        </DialogHeader>
                        <BillingForm 
                          bill={bill} 
                          onSubmit={handleUpdateBill}
                        />
                      </DialogContent>
                    </Dialog>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteBill(bill.id)}
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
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
