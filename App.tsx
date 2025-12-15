import React, { useState, useEffect } from 'react';
import { InputSection } from './components/InputSection';
import { ResultSection } from './components/ResultSection';
import { parseAlertLog, generateArmsUrl, ParsedResult } from './utils';
import { DEFAULT_SIDE_FILTERS } from './constants';

const DEFAULT_INPUT = `告警名称: cloudyee-onlord-customer-2-接口异常响应时间
告警时间: 2025-12-15 01:22:49
恢复时间: 2025-12-15 01:56:51`;

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>(DEFAULT_INPUT);
  const [parsedResult, setParsedResult] = useState<ParsedResult>({
    appName: null,
    appId: null,
    fromTimeStr: null,
    toTimeStr: null,
    fromTs: null,
    toTs: null
  });
  const [generatedUrl, setGeneratedUrl] = useState<string>('');

  useEffect(() => {
    // Parse whenever input changes
    const result = parseAlertLog(inputText);
    setParsedResult(result);

    if (result.appId && result.fromTs && result.toTs) {
      const url = generateArmsUrl(result.appId, result.fromTs, result.toTs, DEFAULT_SIDE_FILTERS);
      setGeneratedUrl(url);
    } else {
      setGeneratedUrl('');
    }
  }, [inputText]);

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold text-lg">
                A
             </div>
             <div>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">ARMS Link Generator</h1>
                <p className="text-xs text-gray-500">Log Parser & URL Builder</p>
             </div>
          </div>
          <a 
            href="https://armsnext.console.aliyun.com/" 
            target="_blank" 
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            rel="noreferrer"
          >
            Aliyun Console &rarr;
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Input */}
          <section className="flex flex-col gap-6">
            <InputSection value={inputText} onChange={setInputText} />
            
            {/* Instructions / Info Box */}
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-5">
              <h3 className="text-sm font-bold text-blue-800 mb-2">How it works</h3>
              <ul className="list-disc list-inside text-sm text-blue-700 space-y-1">
                <li>Parses <strong>告警名称</strong> to find the App ID from the internal map.</li>
                <li>Parses <strong>告警时间</strong> (start) and <strong>恢复时间</strong> (end).</li>
                <li>Converts time strings to <strong>UTC timestamps</strong>.</li>
                <li>Generates a direct deep-link to the ARMS Tracing console.</li>
              </ul>
            </div>
          </section>

          {/* Right Column: Result */}
          <section>
             <ResultSection result={parsedResult} generatedUrl={generatedUrl} />
          </section>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-4 py-6 text-center text-gray-400 text-sm">
        Generated URL targets <code>cn-shenzhen</code> region.
      </footer>
    </div>
  );
};

export default App;