import React from 'react';
import {
  Award,
  Download,
  CheckCircle,
  AlertTriangle,
  ArrowLeft,
  Sparkles,
  BookOpen,
  Target,
  FileCheck
} from 'lucide-react';
import { FinalReport } from '../types';

interface InterviewReportViewProps {
  report: FinalReport;
  onBackToDashboard: () => void;
}

export const InterviewReportView: React.FC<InterviewReportViewProps> = ({
  report,
  onBackToDashboard
}) => {

  const handleDownloadJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Interview_Report_${report.candidateName.replace(/\s+/g, '_')}_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToDashboard}
            className="p-2.5 rounded-xl bg-white/10 border border-white/10 text-slate-300 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-white">Interview Report</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Completed on {report.completedAt} for <span className="font-semibold text-slate-200">{report.candidateName}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadJson}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 border border-white/20 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Report</span>
          </button>
        </div>
      </div>

      {/* Main Score Section: Overall Score Left vs Score Breakdown Right */}
      <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Left Circular Gauge */}
        <div className="flex flex-col items-center justify-center text-center md:border-r border-white/10 md:pr-8">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Overall Score</p>
          <div className="relative w-36 h-36">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" className="stroke-white/10" strokeWidth="10" fill="transparent" />
              <circle
                cx="50"
                cy="50"
                r="40"
                className="stroke-blue-500"
                strokeWidth="10"
                strokeDasharray={`${2 * Math.PI * 40}`}
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - report.overallScore / 100)}`}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-white">{report.overallScore}%</span>
              <span className="text-xs font-bold text-emerald-400 mt-0.5">{report.gradeLabel}</span>
            </div>
          </div>
        </div>

        {/* Right Score Breakdown Bars */}
        <div className="md:col-span-2 space-y-3">
          <h2 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
            Score Breakdown
          </h2>

          <div className="space-y-2 text-xs font-semibold">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Technical Knowledge</span>
                <span className="font-bold text-white">{report.scoreBreakdown.technicalKnowledge}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${report.scoreBreakdown.technicalKnowledge}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Conceptual Understanding</span>
                <span className="font-bold text-white">{report.scoreBreakdown.conceptualUnderstanding}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-purple-500 transition-all duration-500" style={{ width: `${report.scoreBreakdown.conceptualUnderstanding}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Problem Solving</span>
                <span className="font-bold text-white">{report.scoreBreakdown.problemSolving}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${report.scoreBreakdown.problemSolving}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>System Design</span>
                <span className="font-bold text-white">{report.scoreBreakdown.systemDesign}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-amber-500 transition-all duration-500" style={{ width: `${report.scoreBreakdown.systemDesign}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Communication</span>
                <span className="font-bold text-white">{report.scoreBreakdown.communication}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-pink-500 transition-all duration-500" style={{ width: `${report.scoreBreakdown.communication}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Strengths & Areas to Improve Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4" />
            Strengths
          </h3>
          <ul className="space-y-2 text-xs text-slate-300 font-medium">
            {report.strengths.map((s, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            Areas to Improve
          </h3>
          <ul className="space-y-2 text-xs text-slate-300 font-medium">
            {report.areasToImprove.map((a, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-rose-400 font-bold">•</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Detailed Question Performance Table */}
      <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white">Question Performance Breakdown</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-2.5 px-3">Q#</th>
                <th className="py-2.5 px-3">Topic</th>
                <th className="py-2.5 px-3">Day</th>
                <th className="py-2.5 px-3">Difficulty</th>
                <th className="py-2.5 px-3 text-right">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-xs font-medium text-slate-200">
              {report.questionPerformance.map((q, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-3 font-bold">{idx + 1}</td>
                  <td className="py-3 px-3 font-semibold">{q.topic}</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded bg-blue-500/20 border border-blue-500/30 text-blue-300 font-bold text-[10px]">
                      Day {q.day}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/30 text-amber-300 font-bold text-[10px]">
                      {q.difficulty}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right font-extrabold text-blue-400">
                    {q.score}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
