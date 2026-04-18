'use client';
import { useState } from "react";
export default function Home() {
  const [AdmissionReason, setAdmissionReason] = useState('');
  const [LengthOfStay, setLengthOfStay] = useState('');
  const [ProceduresDone, setProceduresDone] = useState('');
  const [MobilityAtDischarge, setMobilityAtDischarge] = useState('');
  const [HomeSupport, setHomeSupport] = useState('');
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setOutput("");
    try {
      const res = await fetch("/api/generate", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ admission_reason,length_of_stay,procedures_done,mobility_at_discharge,home_support }) });
      const data = await res.json(); setOutput(data.result || data.error || "No response");
    } catch(e:any) { setOutput("Error: " + e.message); }
    setLoading(false);
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">AI Hospital Discharge Planner</h1>
          <p className="text-gray-400 mb-8">AI-powered healthcare tool.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div><label className="block text-sm text-gray-400 mb-1">Admission Reason</label><input value={AdmissionReason} onChange={e=>setAdmissionReason(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Length Of Stay</label><input value={LengthOfStay} onChange={e=>setLengthOfStay(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Procedures Done</label><input value={ProceduresDone} onChange={e=>setProceduresDone(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Mobility At Discharge</label><input value={MobilityAtDischarge} onChange={e=>setMobilityAtDischarge(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Home Support</label><input value={HomeSupport} onChange={e=>setHomeSupport(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" /></div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white disabled:opacity-50" style={backgroundColor:"hsl(265,55%,50%)"}>{loading?"Generating...":"Generate"}</button>
          </form>
          {output && <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg"><pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre></div>}
        </div>
      </div>
    </div>
  );
}