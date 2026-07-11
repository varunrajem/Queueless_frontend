import { QRCodeSVG } from 'qrcode.react';
import { FiX, FiDownload, FiCheck } from 'react-icons/fi';
import { useState } from 'react';

const QRModal = ({ isOpen, onClose, tokenNumber, officeName }) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    // Generate simple download for QR code by targeting the SVG element
    const svgElement = document.getElementById('ticket-qr-code');
    if (!svgElement) return;

    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    
    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = `QueueLess-Ticket-${tokenNumber}.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white dark:bg-darkCard rounded-2xl p-6 w-full max-w-sm border border-slate-100 dark:border-slate-800 shadow-2xl z-10 text-center transition-all duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 bg-slate-100 dark:bg-slate-850 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg transition-colors"
        >
          <FiX className="h-5 w-5" />
        </button>

        {/* Header */}
        <h3 className="font-outfit text-xl font-bold text-secondary dark:text-white mt-2">
          Virtual Queue Ticket
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 capitalize">
          {officeName.replace('-', ' ')}
        </p>

        {/* QR Frame */}
        <div className="my-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl inline-block border border-slate-200/50 dark:border-slate-800">
          <QRCodeSVG 
            id="ticket-qr-code"
            value={tokenNumber} 
            size={180}
            bgColor="#FFFFFF"
            fgColor="#0F172A"
            level="H"
            includeMargin={true}
          />
        </div>

        {/* Token Number display */}
        <div className="bg-primary/5 dark:bg-primary/10 border border-primary/10 rounded-xl py-3 px-4 mb-4">
          <p className="text-xs text-primary font-semibold tracking-wider uppercase">Token Number</p>
          <p className="text-2xl font-bold text-primary font-outfit tracking-wide mt-0.5">{tokenNumber}</p>
        </div>

        {/* Action Button */}
        <button
          onClick={handleDownload}
          className="w-full py-3 bg-slate-900 dark:bg-slate-700 hover:bg-black dark:hover:bg-slate-600 text-white font-medium rounded-xl flex items-center justify-center gap-2 transition-all duration-200"
        >
          {downloaded ? (
            <>
              <FiCheck className="text-emerald-400" /> Saved!
            </>
          ) : (
            <>
              <FiDownload /> Download Ticket SVG
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default QRModal;
