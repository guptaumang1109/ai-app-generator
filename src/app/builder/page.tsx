'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { validateConfig } from '@/engine/validator';
import { DynamicRenderer } from '@/engine/renderer';
import { extractDbModelFromUi, generatePrismaSchema } from '@/engine/dbCompiler';
import { generateApiRoute } from '@/engine/apiCompiler';
import { generateWorkflowLogic } from '@/engine/workflowCompiler';
import { AppConfig } from '@/types/metadata';

export default function BuilderApp() {
  const router = useRouter();
  const [jsonInput, setJsonInput] = useState<string>(JSON.stringify(initialMockData, null, 2));
  const [config, setConfig] = useState<AppConfig | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // The 4 Engine Output States
  const [dbSchema, setDbSchema] = useState<string>('');
  const [apiRouteCode, setApiRouteCode] = useState<string>('');
  const [workflowCode, setWorkflowCode] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'editor' | 'database' | 'api' | 'workflow'>('editor');

  // Protect the route
  useEffect(() => {
    const authStatus = localStorage.getItem('auth_token');
    if (!authStatus) {
      router.push('/'); 
    }
  }, [router]);

  // Synchronized Full-Stack Compilation Engine Loop
  useEffect(() => {
    try {
      const parsed = JSON.parse(jsonInput);
      const validated = validateConfig(parsed); 
      setConfig(validated);
      setError(null);

      // 1. Compile Database Schema
      const extractedModel = extractDbModelFromUi(validated);
      const rawSchema = generatePrismaSchema(extractedModel);
      setDbSchema(rawSchema);

      // 2. Compile API Routes
      const rawApiCode = generateApiRoute(validated);
      setApiRouteCode(rawApiCode);

      // 3. Compile Frontend Workflow Logic
      const rawWorkflow = generateWorkflowLogic(validated);
      setWorkflowCode(rawWorkflow);

    } catch (err: any) {
      if (err instanceof SyntaxError) {
        setError(`JSON Syntax Error: ${err.message}`);
      } else if (err.errors && Array.isArray(err.errors)) {
        const formattedErrors = err.errors
          .map((e: any) => `- [${e.path.join('.') || 'root'}]: ${e.message}`)
          .join('\n');
        setError(`Validation Error:\n${formattedErrors}`);
      } else {
        setError(err.message || "Invalid JSON structure");
      }
    }
  }, [jsonInput]);

  return (
    <div className="h-screen w-screen flex bg-gray-900 text-white overflow-hidden font-sans">
      
      {/* LEFT SIDEBAR: Platform Navigation */}
      <aside className="w-16 border-r border-gray-800 flex flex-col items-center py-4 gap-6 bg-black z-10 shrink-0">
        <Link href="/" title="Back to Home" className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center font-bold text-xs hover:bg-blue-500 transition">
          Ai
        </Link>
        <div className="w-8 h-8 rounded-md bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white cursor-pointer" title="Projects">
          📁
        </div>
        <div className="w-8 h-8 rounded-md bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white cursor-pointer" title="Settings">
          ⚙️
        </div>
      </aside>

      {/* MIDDLE PANEL: Unified Functional Configuration Workspace */}
      <section className="w-1/3 flex flex-col border-r border-gray-800 bg-[#0d1117] h-full overflow-hidden">
        
        {/* 4-Tab Header Switcher */}
        <div className="h-14 border-b border-gray-800 flex items-center px-4 bg-[#161b22] gap-4 shrink-0 overflow-x-auto no-scrollbar select-none">
          {['editor', 'database', 'api', 'workflow'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`text-xs font-semibold cursor-pointer h-full border-b-2 transition flex items-center whitespace-nowrap ${
                activeTab === tab ? 'border-blue-500 text-white' : 'border-transparent text-gray-400 hover:text-gray-200'
              }`}
            >
              {tab === 'editor' ? 'JSON Config' : tab === 'database' ? 'DB Schema' : tab === 'api' ? 'API Routes' : 'Workflows'}
            </button>
          ))}
        </div>
        
        {/* Real-time Dynamic Code Playground Area */}
        <div className="flex-1 min-h-0 w-full relative bg-[#0d1117]">
          {activeTab === 'editor' && (
            <textarea
              className="w-full h-full p-6 font-mono text-xs outline-none bg-transparent text-green-400 resize-none leading-relaxed"
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              spellCheck={false}
            />
          )}

          {activeTab === 'database' && (
            <pre className="w-full h-full p-6 font-mono text-xs text-blue-400 bg-gray-950 overflow-auto whitespace-pre-wrap select-all selection:bg-gray-800 leading-relaxed">
              {dbSchema}
            </pre>
          )}

          {activeTab === 'api' && (
            <pre className="w-full h-full p-6 font-mono text-xs text-purple-400 bg-gray-950 overflow-auto whitespace-pre-wrap select-all selection:bg-gray-800 leading-relaxed">
              {apiRouteCode}
            </pre>
          )}

          {activeTab === 'workflow' && (
            <pre className="w-full h-full p-6 font-mono text-xs text-orange-400 bg-gray-950 overflow-auto whitespace-pre-wrap select-all selection:bg-gray-800 leading-relaxed">
              {workflowCode}
            </pre>
          )}
        </div>

        {/* Dynamic Error Status Bar */}
        {error && (
          <div className="p-4 bg-red-950/40 border-t border-red-900/50 text-red-400 text-xs font-mono whitespace-pre-wrap shrink-0 max-h-40 overflow-y-auto">
            {error}
          </div>
        )}
      </section>

      {/* RIGHT PANEL: Live App Preview Canvas */}
      <section className="flex-1 flex flex-col bg-gray-50 relative overflow-hidden">
        {/* Canvas Controller Bar */}
        <div className="h-14 border-b border-gray-200 bg-white flex items-center justify-between px-6 shrink-0 shadow-sm z-10">
          <div className="flex items-center gap-4 text-sm font-medium text-gray-600">
            <span className="text-gray-900 font-semibold">Preview: {config?.appName || 'Untitled App'}</span>
            <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-[10px] font-bold uppercase tracking-wider">
              Runtime Active
            </span>
          </div>
          <div className="flex gap-2 select-none">
            <button className="px-3 py-1.5 text-xs font-medium border border-gray-200 rounded-md text-gray-600 bg-white shadow-sm hover:bg-gray-50 transition cursor-pointer">Desktop</button>
            <button className="px-3 py-1.5 text-xs font-medium border border-gray-200 rounded-md text-gray-600 bg-white shadow-sm hover:bg-gray-50 transition cursor-not-allowed opacity-60" disabled>Mobile</button>
          </div>
        </div>

        {/* Generated Target Output Screen */}
        <div className="flex-1 overflow-y-auto p-8 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
          <div className="max-w-4xl mx-auto">
            <div className={config?.layout === 'grid' ? 'grid grid-cols-2 gap-6' : 'flex flex-col gap-6'}>
              {config?.components && config.components.length > 0 ? (
                config.components.map((comp) => (
                  <DynamicRenderer key={comp.id} config={comp} />
                ))
              ) : (
                <div className="text-center p-12 bg-white rounded-xl border border-gray-200 text-gray-400 font-medium text-sm">
                  Empty layout configuration. Add components to begin rendering.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

const initialMockData = {
  appName: "SaaS Admin Panel",
  layout: "grid",
  components: [
    {
      id: "comp_rev_data",
      type: "Card",
      label: "Revenue Data",
      children: [{ id: "btn_download", type: "Button", label: "Download CSV" }]
    },
    {
      id: "comp_active_users",
      type: "Card",
      label: "Active Users",
      children: [{ id: "btn_view_list", type: "Button", label: "View List" }]
    }
  ]
};