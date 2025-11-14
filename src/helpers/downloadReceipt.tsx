import { jsPDF } from 'jspdf';

interface ReceiptData {
    status: string;
    to: string;
    txId: string;
    accountType: string;
    customerName: string;
    meterNumber: string;
    units: string;
    token: string;
    network: string;
    address: string;
    service: string;
}
export function downloadReceipt(data: ReceiptData) {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text('Transaction Receipt', 10, 15);

    doc.setFontSize(12);
    doc.text(`Status: ${data.status}`, 10, 30);
    doc.text(`To: ${data.to}`, 10, 40);
    doc.text(`Transaction ID: ${data.txId}`, 10, 50);
    if (data.service === 'electricity') {
        doc.text(`Account Type: ${data.accountType}`, 10, 60);
        doc.text(`Customer Name: ${data.customerName}`, 10, 70);
        doc.text(`Meter Number: ${data.meterNumber}`, 10, 80);
        doc.text(`Units: ${data.units}`, 10, 90);
        doc.text(`Token: ${data.token}`, 10, 100);
        doc.text(`Network: ${data.network}`, 10, 110);
        doc.text(`Address:`, 10, 120);
        doc.text(data.address, 10, 130, { maxWidth: 180 });
    } else {
        doc.text(`Token: ${data.token}`, 10, 60);
        doc.text(`Network: ${data.network}`, 10, 70);
    }

    // long text field

    doc.save('receipt.pdf');
}
