import { jsPDF } from 'jspdf';

interface ReceiptData {
    amount: number;
    status: string;
    to: string;
    txId: string;
    accountType: string;
    customerName: string;
    meterNumber: string;
    customerId: string;
    units: string;
    address: string;
    service: string;
}

export async function downloadReceipt(data: ReceiptData) {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 20;

    // ============================
    // HEADER BAR
    // ============================
    doc.setFillColor(79, 57, 246); // Brand color
    doc.rect(0, 0, pageWidth, 20, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.text('Elite Africa - Transaction Receipt', pageWidth / 2, 13, {
        align: 'center',
    });
    doc.setTextColor(0, 0, 0); // reset text color

    y += 15;

    // ============================
    // RECEIPT ROUNDED BOX
    // ============================
    const boxX = 10;
    const boxWidth = pageWidth - 20;
    const radius = 5;
    let boxHeight = 180; // approximate, grows with content

    doc.setFillColor(245, 245, 255); // light fill
    doc.setDrawColor(79, 57, 246); // brand border
    doc.setLineWidth(0.7);
    doc.roundedRect(boxX, y, boxWidth, boxHeight, radius, radius, 'FD');

    y += 12;

    // ============================
    // SECTION TITLE
    // ============================
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(79, 57, 246); // brand color
    doc.text('Transaction Details', pageWidth / 2, y, { align: 'center' });
    doc.setTextColor(0, 0, 0);
    y += 10;

    // Divider line inside box
    doc.setDrawColor(200, 200, 200);
    doc.line(boxX + 5, y, boxX + boxWidth - 5, y);
    y += 10;

    // ============================
    // HELPER TO ADD FIELDS
    // ============================
    const addField = (label: string, value: string | number) => {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12);
        doc.text(`${label}:`, boxX + 10, y);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(12);
        doc.text(String(value || '-'), boxX + 60, y);
        y += 9;
    };

    // ============================
    // GENERAL FIELDS
    // ============================
    addField('Amount', `₦${data.amount}`);
    addField('Status', data.status);
    addField('Receiver', data.to);
    addField('Transaction ID', data.txId);
    addField('Customer ID', data.customerId);

    // Electricity-specific fields
    if (data.service === 'electricity') {
        addField('Account Type', data.accountType);
        addField('Customer Name', data.customerName);
        addField('Meter Number', data.meterNumber);
        addField('Units', data.units);

        doc.setFont('helvetica', 'bold');
        doc.text('Address:', boxX + 10, y);
        y += 6;

        doc.setFont('helvetica', 'normal');
        doc.text(data.address || '-', boxX + 10, y, {
            maxWidth: boxWidth - 20,
        });
        y += 12;
    }

    // Bottom Divider
    doc.setDrawColor(200, 200, 200);
    doc.line(boxX + 5, y, boxX + boxWidth - 5, y);
    y += 12;

    // ============================
    // FOOTER
    // ============================
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(11);
    doc.setTextColor(100, 100, 100);
    doc.text('Thank you for choosing Elite Africa.', pageWidth / 2, y, {
        align: 'center',
    });

    // Save PDF
    doc.save(`receipt-${data.txId}.pdf`);
}
