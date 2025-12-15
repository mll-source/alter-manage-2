import React from 'react';

interface InputSectionProps {
  value: string;
  onChange: (val: string) => void;
}

export const InputSection: React.FC<InputSectionProps> = ({ value, onChange }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Raw Alert Log
        </h2>
        <span className="text-xs text-gray-400">Paste your alert text below</span>
      </div>
      <textarea
        className="w-full h-64 p-4 border border-gray-300 rounded-md font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none bg-gray-50 text-gray-700"
        placeholder={`告警名称: cloudyee-onlord-customer-2-接口异常响应时间
告警时间: 2025-12-15 01:22:49
恢复时间: 2025-12-15 01:56:51`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};