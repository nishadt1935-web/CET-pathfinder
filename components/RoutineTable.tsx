
import React from 'react';
import { TimeSlot } from '../types';

interface Props {
  title: string;
  slots: TimeSlot[];
  icon: React.ReactNode;
}

const RoutineTable: React.FC<Props> = ({ title, slots, icon }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="text-indigo-600">{icon}</div>
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      </div>
      <div className="space-y-3">
        {slots.map((slot, idx) => (
          <div key={idx} className="flex items-start gap-4 p-3 rounded-lg bg-slate-50 border border-slate-100">
            <div className="min-w-[80px] text-sm font-bold text-indigo-600 whitespace-nowrap">{slot.time}</div>
            <div className="text-sm text-slate-700">{slot.activity}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoutineTable;
