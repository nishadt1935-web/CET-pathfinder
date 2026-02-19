
import React from 'react';
import { YearPlan } from '../types';

interface Props {
  title: string;
  plan: YearPlan;
  color: 'indigo' | 'emerald';
}

const PlanSection: React.FC<Props> = ({ title, plan, color }) => {
  const colorClasses = {
    indigo: 'bg-indigo-50 border-indigo-200 text-indigo-700',
    emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700'
  };

  const tableHeaderClasses = color === 'indigo' ? 'bg-indigo-100 text-indigo-900' : 'bg-emerald-100 text-emerald-900';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-8">
      <div className={`px-6 py-4 border-b flex justify-between items-center ${color === 'indigo' ? 'border-indigo-100' : 'border-emerald-100'}`}>
        <h2 className={`text-xl font-bold ${color === 'indigo' ? 'text-indigo-900' : 'text-emerald-900'}`}>{title}</h2>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${colorClasses[color]}`}>
          {plan.goal}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className={tableHeaderClasses}>
            <tr>
              <th className="px-6 py-3 text-xs font-semibold uppercase">Month</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase">Physics</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase">Chemistry</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase">Mathematics</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase">Biology</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase">Focus</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {plan.months.map((m, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-bold text-slate-900">{m.month}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{m.subjects.Physics}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{m.subjects.Chemistry}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{m.subjects.Maths}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{m.subjects.Biology}</td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] px-2 py-0.5 rounded font-medium border ${color === 'indigo' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                    {m.focus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlanSection;
