import React from 'react';
import { Settings, Download } from 'lucide-react';

export const ReportSelector = ({ currentRange, onRangeChange, onDownload }) => (
    <div className="flex items-center gap-2">
        <div className="flex bg-black/40 border border-gray-800 rounded p-1">
            {['WEEK', 'MONTH'].map(range => (
                <button
                    key={range}
                    onClick={() => onRangeChange(range)}
                    className={`px-3 py-1 text-[10px] font-bold tracking-widest transition-all ${currentRange === range
                        ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-[0_0_10px_rgba(0,240,255,0.2)]'
                        : 'text-gray-600 hover:text-gray-400'
                        }`}
                >
                    {range}
                </button>
            ))}
        </div>
        <button
            onClick={onDownload}
            className="px-3 py-1.5 bg-purple-500/10 border border-purple-500/30 text-purple-400 text-[9px] font-bold tracking-widest uppercase hover:bg-purple-500/20 transition-all flex items-center gap-1"
        >
            <Download size={12} /> Download Report
        </button>
    </div>
);

export const CyberCard = ({ children, className = "", title, titleColor = "text-cyan-400" }) => (
    <div className={`relative bg-black/40 border border-white/5 p-6 backdrop-blur-2xl rounded-3xl group hover:border-cyan-500/50 transition-all duration-700 shadow-[20px_20px_50px_rgba(0,0,0,0.5)] overflow-hidden ${className}`}>
        {/* Animated Internal Glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl group-hover:bg-cyan-500/10 transition-all duration-1000"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl group-hover:bg-purple-500/10 transition-all duration-1000"></div>

        {/* Decorative Lines */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

        {title && (
            <div className={`text-[11px] font-display font-bold ${titleColor} tracking-[0.3em] uppercase mb-6 flex items-center justify-between border-b border-white/10 pb-3`}>
                <span className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></div>
                    {title}
                </span>
                <div className="flex gap-1">
                    <div className="w-1 h-3 bg-white/5"></div>
                    <div className="w-1 h-3 bg-white/10"></div>
                </div>
            </div>
        )}

        <div className="relative z-10">
            {children}
        </div>
    </div>
);

export const CyberButton = ({ children, onClick, active, variant = 'primary', className = '' }) => {
    const baseStyle = "px-5 py-2.5 text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-500 flex items-center justify-center gap-2 relative overflow-hidden group rounded-xl active:scale-95";

    const variants = {
        primary: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500 hover:text-black hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]",
        secondary: "bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 hover:text-white",
        danger: "bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500 hover:text-black hover:shadow-[0_0_30px_rgba(239,68,68,0.4)]"
    };

    return (
        <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 transform skew-x-12"></div>
            <span className="relative z-10 flex items-center gap-2">
                {children}
            </span>
        </button>
    );
};

export const GoalModal = ({ isOpen, onClose, title, fields = [], onSave }) => {
    if (!isOpen) return null;

    const handleSubmit = () => {
        const data = {};
        fields.forEach(field => {
            const el = document.getElementById(field.id);
            if (el) data[field.id] = el.value;
        });
        onSave(data);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <CyberCard className="w-full max-w-md border-cyan-400 shadow-[0_0_30px_rgba(0,240,255,0.2)] max-h-[90vh] overflow-y-auto">
                <h2 className="text-xl font-display font-bold text-white mb-6 uppercase tracking-widest flex items-center gap-2">
                    <Settings size={20} className="text-cyan-400 animate-spin-slow" /> {title} Config
                </h2>

                <div className="space-y-4">
                    {fields.map((field) => (
                        <div key={field.id}>
                            <label className="block text-xs font-mono text-cyan-600 mb-1 uppercase tracking-wider">{field.label}</label>
                            <input
                                id={field.id}
                                type={field.type || "text"}
                                defaultValue={field.defaultValue}
                                className="w-full bg-black/50 border border-cyan-900/50 text-cyan-100 p-2 text-sm font-mono focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(0,240,255,0.1)] outline-none"
                            />
                        </div>
                    ))}
                </div>

                <div className="flex gap-4 mt-8">
                    <CyberButton variant="secondary" onClick={onClose} className="flex-1">Cancel</CyberButton>
                    <CyberButton variant="primary" onClick={handleSubmit} className="flex-1">Save Protocol</CyberButton>
                </div>
            </CyberCard>
        </div>
    );
};
