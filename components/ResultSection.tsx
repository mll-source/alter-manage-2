import React from 'react';
import { ParsedResult } from '../utils';

interface ResultSectionProps {
  result: ParsedResult;
  generatedUrl: string;
}

export const ResultSection: React.FC<ResultSectionProps> = ({ result, generatedUrl }) => {
  const { appName, appId, fromTimeStr, toTimeStr, fromTs, toTs, error } = result;

  const copyToClipboard = () => {
    if (generatedUrl) {
      navigator.clipboard.writeText(generatedUrl);
      alert("URL copied to clipboard!");
    }
  };

  if (!appName && !fromTimeStr && !toTimeStr) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 h-full flex flex-col items-center justify-center text-gray-400">
        <svg className="w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
        <p>Parsing results will appear here</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 h-full flex flex-col">
      <h2 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
        Extracted Data
      </h2>

      {error ? (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
          <p className="text-red-700">{error}</p>
        </div>
      ) : (
        <div className="space-y-4 mb-6">
          <div className="bg-gray-50 p-3 rounded-md border border-gray-100">
            <span className="text-xs font-bold text-gray-500 uppercase block mb-1">App Name</span>
            <div className="text-gray-800 font-medium">{appName || "-"}</div>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-md border border-gray-100">
             <span className="text-xs font-bold text-gray-500 uppercase block mb-1">App ID</span>
             <div className="text-gray-800 font-mono text-sm break-all">{appId || <span className="text-red-500">Not Found in Mapping</span>}</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-3 rounded-md border border-gray-100">
              <span className="text-xs font-bold text-gray-500 uppercase block mb-1">Start Time (UTC)</span>
              <div className="text-gray-800 text-sm">{fromTimeStr || "-"}</div>
              <div className="text-xs text-gray-400 font-mono mt-1">{fromTs ? `${fromTs} ms` : ''}</div>
            </div>
            <div className="bg-gray-50 p-3 rounded-md border border-gray-100">
              <span className="text-xs font-bold text-gray-500 uppercase block mb-1">End Time (UTC)</span>
              <div className="text-gray-800 text-sm">{toTimeStr || "-"}</div>
              <div className="text-xs text-gray-400 font-mono mt-1">{toTs ? `${toTs} ms` : ''}</div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-auto pt-4 border-t border-gray-100">
        <span className="text-xs font-bold text-gray-500 uppercase block mb-2">Generated ARMS URL</span>
        {appId && fromTs && toTs ? (
            <div className="flex flex-col gap-3">
              <textarea 
                readOnly
                className="w-full h-24 p-3 bg-blue-50 border border-blue-200 text-blue-900 text-xs rounded-md break-all font-mono resize-none focus:outline-none"
                value={generatedUrl}
              />
              <div className="flex gap-2">
                <a 
                  href={generatedUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-center font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Open ARMS Console
                </a>
                <button 
                  onClick={copyToClipboard}
                  className="px-4 py-2 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 rounded-md transition-colors duration-200"
                  title="Copy to Clipboard"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                </button>
              </div>
            </div>
        ) : (
            <div className="p-4 bg-gray-100 rounded-md text-center text-sm text-gray-500 italic">
                Valid App ID and Timestamps required to generate URL.
            </div>
        )}
      </div>
    </div>
  );
};