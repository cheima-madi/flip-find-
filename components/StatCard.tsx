import React from 'react';

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  highlight?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ icon: Icon, label, value, highlight }) => {
  return (
    <div className={`
      flex items-center gap-3 px-4 py-2 rounded-xl border-2
      ${highlight 
        ? 'bg-yellow-50 border-yellow-400 text-yellow-900' 
        : 'bg-white border-slate-200 text-slate-700'}
      shadow-sm min-w-[120px]
    `}>
      <div className={`p-2 rounded-lg ${highlight ? 'bg-yellow-200' : 'bg-slate-100'}`}>
        <Icon size={20} className={highlight ? 'text-yellow-700' : 'text-slate-500'} />
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-wider opacity-60">{label}</span>
        <span className="text-lg font-bold leading-none">{value}</span>
      </div>
    </div>
  );
};

export default StatCard;