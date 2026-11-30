// src/pages/student/FeePayments.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CreditCard,
  Building,
  CheckCircle2,
  Clock,
  Download,
  Receipt,
  ArrowRight,
  ShieldCheck,
  Calendar,
  AlertCircle,
  QrCode,
  Printer,
  ChevronRight,
  ExternalLink,
  Check,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';

export default function FeePayments() {
  const { currentUser } = useAuth();
  const { payments, simulatePayment, showToast } = useApp();
  const navigate = useNavigate();

  const regNo = currentUser?.regNo || '12400002';
  const studentName = currentUser?.name || 'L Jithesh';
  const currentHostel = currentUser?.hostelName || 'Hostel BS13';
  const currentRoom = currentUser?.room || 'B-811';

  // State
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [receiptInvoice, setReceiptInvoice] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [isProcessing, setIsProcessing] = useState(false);

  // Student payments
  const studentPayments = payments.filter(
    (p) => p.studentId === currentUser?.id || p.rollNo === regNo || p.studentName === studentName
  ).length > 0 ? payments.filter(
    (p) => p.studentId === currentUser?.id || p.rollNo === regNo || p.studentName === studentName
  ) : payments;

  // Financial Stats
  const totalAmount = studentPayments.reduce((sum, p) => sum + (p.totalAmount || 0), 0);
  const paidAmount = studentPayments.reduce((sum, p) => sum + (p.paidAmount || 0), 0);
  const pendingAmount = studentPayments.reduce((sum, p) => sum + (p.pendingAmount || 0), 0);
  const pendingInvoice = studentPayments.find((p) => p.status === 'Pending');

  const handlePayNow = (invoice) => {
    setSelectedInvoice(invoice);
  };

  const handleConfirmPayment = (e) => {
    e.preventDefault();
    if (!selectedInvoice) return;

    setIsProcessing(true);
    setTimeout(() => {
      simulatePayment(selectedInvoice.id);
      setIsProcessing(false);
      setSelectedInvoice(null);
    }, 800);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5 animate-fade-in py-1">
      {/* ── Top Header Banner (Matches rest of website) ── */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#105d58] border border-[#99f6e4]">
            <Building className="h-3 w-3 text-[#105d58]" />
            {currentHostel} • Room {currentRoom} Accounts Desk
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Fees &amp; Payments
          </h1>
          <p className="text-xs text-slate-500">
            View semester room rent invoices, transaction histories, fee breakdowns, and settle upcoming dues.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          {pendingInvoice ? (
            <button
              onClick={() => handlePayNow(pendingInvoice)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-all shadow-2xs"
            >
              <CreditCard className="h-3.5 w-3.5" />
              <span>Pay Pending Dues (₹{pendingInvoice.pendingAmount.toLocaleString()})</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-teal-50 border border-teal-200 px-3.5 py-2 text-xs font-bold text-teal-800">
              <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
              <span>All Dues Settled</span>
            </span>
          )}
          <button
            onClick={() => showToast('Full academic fee statement downloaded to your device.', 'info')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-2xs"
          >
            <Download className="h-3.5 w-3.5 text-slate-500" />
            <span>Download Statement</span>
          </button>
        </div>
      </div>

      {/* ── 4 Compact Financial Stat Boxes ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Billed Dues</span>
          <p className="mt-1 text-2xl font-bold text-slate-900">₹{totalAmount.toLocaleString()}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Academic Year 2026-27</p>
        </div>

        <div className="rounded-2xl border border-teal-200/70 bg-gradient-to-br from-teal-50/40 to-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">Settled (Paid)</span>
          <p className="mt-1 text-2xl font-bold text-teal-600">₹{paidAmount.toLocaleString()}</p>
          <p className="text-[11px] text-teal-700/80 mt-0.5">Verified online transactions</p>
        </div>

        <div className="rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50/40 to-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">Outstanding Dues</span>
          <p className="mt-1 text-2xl font-bold text-amber-600">₹{pendingAmount.toLocaleString()}</p>
          <p className="text-[11px] text-amber-700/80 mt-0.5">Spring 2027 semester term</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Next Due Date</span>
          <p className="mt-1 text-xl font-bold text-slate-900">
            {pendingInvoice?.dueDate ? pendingInvoice.dueDate : 'Jan 10, 2027'}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">Grace period: 7 working days</p>
        </div>
      </div>

      {/* ── Invoice List Cards ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <h2 className="text-sm font-bold text-slate-900">Semester Hostel Invoices &amp; Receipts</h2>
          <span className="text-xs text-slate-500">{studentPayments.length} records found</span>
        </div>

        <div className="space-y-3.5">
          {studentPayments.map((inv) => {
            const isPaid = inv.status === 'Paid';

            return (
              <div
                key={inv.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs hover:border-teal-300 transition-all duration-200 space-y-4"
              >
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-900 bg-slate-100 px-2.5 py-0.5 rounded-md">
                      {inv.invoiceNumber}
                    </span>
                    <span className="text-xs font-bold text-slate-800">
                      {inv.academicTerm}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      • {inv.hostelName} ({inv.roomNumber})
                    </span>
                  </div>

                  <StatusBadge status={inv.status} size="sm" />
                </div>

                {/* Amount & Breakdown Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Left: Total & Payment summary */}
                  <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 space-y-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Total Invoice Amount
                      </span>
                      <p className="text-xl font-bold text-slate-900">
                        ₹{inv.totalAmount?.toLocaleString()}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-200/60 text-xs space-y-1">
                      <div className="flex justify-between text-slate-600">
                        <span>Paid:</span>
                        <strong className="text-teal-700">₹{inv.paidAmount?.toLocaleString()}</strong>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Pending:</span>
                        <strong className={inv.pendingAmount > 0 ? 'text-amber-600' : 'text-slate-800'}>
                          ₹{inv.pendingAmount?.toLocaleString()}
                        </strong>
                      </div>
                      <div className="flex justify-between text-slate-500 text-[11px]">
                        <span>Due Date:</span>
                        <span>{inv.dueDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Middle: Fee itemization */}
                  <div className="md:col-span-2 space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Fee Itemization Breakdown
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {inv.breakdown?.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/50 p-2 text-slate-700"
                        >
                          <span className="truncate pr-2">{item.item}</span>
                          <strong className="shrink-0 text-slate-900">₹{item.amount?.toLocaleString()}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
                  <div>
                    {isPaid ? (
                      <p className="text-[11px] text-slate-500">
                        Paid on <strong className="text-slate-700">{inv.paymentDate}</strong> via{' '}
                        {inv.paymentMethod} (Txn: <span className="font-mono">{inv.transactionId}</span>)
                      </p>
                    ) : (
                      <p className="text-[11px] text-amber-700 font-semibold">
                        Awaiting settlement before {inv.dueDate} to confirm room lock.
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 justify-end">
                    {isPaid ? (
                      <button
                        onClick={() => setReceiptInvoice(inv)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 shadow-2xs transition-colors"
                      >
                        <Receipt className="h-3.5 w-3.5 text-teal-600" />
                        <span>View Official Receipt</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handlePayNow(inv)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-1.5 font-bold text-white hover:bg-teal-700 shadow-2xs transition-colors"
                      >
                        <CreditCard className="h-3.5 w-3.5" />
                        <span>Pay Online Now</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── MODAL 1: PAYMENT GATEWAY SIMULATION ── */}
      {selectedInvoice && (
        <Modal
          isOpen={!!selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
          title="Online Hostel Fee Payment"
          subtitle={`${selectedInvoice.invoiceNumber} • ${selectedInvoice.academicTerm}`}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleConfirmPayment} className="space-y-4 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
              <div className="flex justify-between items-center text-slate-600">
                <span>Student:</span>
                <strong className="text-slate-800">{studentName} ({regNo})</strong>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Hostel &amp; Room:</span>
                <strong className="text-slate-800">{currentHostel} • {currentRoom}</strong>
              </div>
              <div className="flex justify-between items-center text-slate-600 pt-1 border-t border-slate-200">
                <span className="font-bold text-slate-800">Payable Amount:</span>
                <span className="text-lg font-black text-teal-700">
                  ₹{selectedInvoice.pendingAmount?.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Select Method */}
            <div className="space-y-2">
              <label className="block font-bold text-slate-700">Choose Payment Method</label>
              <div className="grid grid-cols-3 gap-2">
                {['UPI', 'NetBanking', 'Debit Card'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`rounded-xl border p-2 text-center font-bold transition-all ${
                      paymentMethod === method
                        ? 'border-teal-500 bg-teal-50 text-teal-800 shadow-2xs'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-3 text-slate-600 text-[11px] space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-teal-800">
                <ShieldCheck className="h-4 w-4 text-teal-600" />
                <span>Simulated University Instant Settlement</span>
              </div>
              <p>
                Transactions simulate 256-bit encrypted gateway settlement. Clicking confirm immediately records paid status.
              </p>
            </div>

            <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isProcessing}
                className="rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700 shadow-2xs disabled:opacity-50"
              >
                {isProcessing ? 'Processing Transaction...' : `Confirm & Pay ₹${selectedInvoice.pendingAmount?.toLocaleString()}`}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* ── MODAL 2: OFFICIAL UNIVERSITY RECEIPT ── */}
      {receiptInvoice && (
        <Modal
          isOpen={!!receiptInvoice}
          onClose={() => setReceiptInvoice(null)}
          title="Official University Hostel Fee Receipt"
          subtitle={`Lovely Professional University • Accounts Directorate`}
          maxWidth="max-w-xl"
        >
          <div className="space-y-4 text-xs">
            {/* Receipt Header */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center space-y-1">
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wide">
                Lovely Professional University
              </h3>
              <p className="text-[11px] text-slate-500">
                Directorate of Student Residential Services • Phagwara, Punjab
              </p>
              <div className="inline-block bg-teal-100 text-teal-800 font-bold px-2.5 py-0.5 rounded text-[10px] mt-1">
                E-RECEIPT: {receiptInvoice.invoiceNumber}
              </div>
            </div>

            {/* Student & Payment Meta */}
            <div className="grid grid-cols-2 gap-3 bg-white p-3 rounded-xl border border-slate-200 text-slate-700 text-xs">
              <div>
                <span className="text-[10px] uppercase text-slate-400 block font-bold">Resident Name</span>
                <span className="font-bold text-slate-900">{studentName}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 block font-bold">Registration No.</span>
                <span className="font-bold text-slate-900">{regNo}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 block font-bold">Hostel Residence</span>
                <span className="font-semibold">{currentHostel} (Room {currentRoom})</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 block font-bold">Academic Session</span>
                <span className="font-semibold">{receiptInvoice.academicTerm}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 block font-bold">Transaction Reference</span>
                <span className="font-mono font-bold text-teal-700">{receiptInvoice.transactionId}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-400 block font-bold">Date of Settlement</span>
                <span className="font-semibold">{receiptInvoice.paymentDate}</span>
              </div>
            </div>

            {/* Breakdown Table */}
            <div className="rounded-xl border border-slate-200 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-[10px] uppercase text-slate-400 font-bold">
                  <tr>
                    <th className="py-2 px-3">Item Description</th>
                    <th className="py-2 px-3 text-right">Amount (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {receiptInvoice.breakdown?.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-2 px-3 text-slate-700">{item.item}</td>
                      <td className="py-2 px-3 text-right font-mono font-semibold text-slate-900">
                        ₹{item.amount?.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 font-bold text-slate-900">
                    <td className="py-2.5 px-3">Total Amount Paid</td>
                    <td className="py-2.5 px-3 text-right font-mono text-teal-700 text-sm">
                      ₹{receiptInvoice.paidAmount?.toLocaleString()}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Footer verification note */}
            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
              <span className="flex items-center gap-1 text-teal-700 font-medium">
                <ShieldCheck className="h-3.5 w-3.5" />
                Digitally Generated &amp; Verified Slip
              </span>
              <span>LPU Finance Portal</span>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handlePrintReceipt}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-semibold text-slate-700 hover:bg-slate-50 shadow-2xs"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Receipt</span>
              </button>
              <button
                type="button"
                onClick={() => setReceiptInvoice(null)}
                className="rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700 shadow-2xs"
              >
                Done
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
