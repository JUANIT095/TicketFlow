"use client";

import React from "react";

type Kpi = { label: string; value: string; sub?: string; tone?: string };

const KPIS: Kpi[] = [
  { label: "Tickets activos", value: "19", sub: "↗ +12%", tone: "purple" },
  { label: "SLA vencidos", value: "4", sub: "↘ -3", tone: "red" },
  { label: "En producción", value: "5", sub: "↗ +5", tone: "purple" },
  { label: "SLA próximos a vencer", value: "3", sub: "", tone: "amber" },
];

const SLATickets = [
  { code: "OVA-125", title: "Liderazgo transformacional en equipos remotos", progress: 10, tag: "Nuevo", days: "19d vencido" },
  { code: "RED-145", title: "Análisis de datos con Excel avanzado", progress: 15, tag: "Nuevo", days: "19d vencido" },
  { code: "MLE-126", title: "Finanzas personales para colaboradores", progress: 45, tag: "En producción", days: "16d vencido" },
];

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">

      <header className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-flowdesk-textDark">Dashboard ejecutivo</h1>
          <p className="text-sm text-flowdesk-textGray mt-1">Visión general de tickets, SLA y producción en tiempo real</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block w-80">
            <input className="w-full border border-flowdesk-border rounded-lg px-3 py-2 text-sm" placeholder="Buscar tickets, contenidos, consecutivos..." />
          </div>
          <button className="bg-flowdesk-purple text-white px-4 py-2 rounded-lg shadow-sm">+ Nuevo ticket</button>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {KPIS.map((k) => (
          <div key={k.label} className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm h-36 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="p-2 bg-flowdesk-purple/10 text-flowdesk-purple rounded-xl text-lg">🎫</span>
              {k.sub ? <span className={`text-xs font-bold ${k.tone === 'red' ? 'text-red-500 bg-red-50' : 'text-green-500 bg-green-50'} px-2 py-0.5 rounded-full`}>{k.sub}</span> : null}
            </div>
            <div>
              <div className="text-3xl font-bold text-flowdesk-textDark">{k.value}</div>
              <div className="text-xs text-flowdesk-textGray mt-0.5">{k.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-flowdesk-textDark">Mix de contenidos</h3>
          <p className="text-xs text-flowdesk-textLight">Distribución por tipo</p>
          <div className="flex justify-center my-6">
            <svg width="140" height="140" viewBox="0 0 42 42" className="transform -rotate-90">
              <circle r="15.9155" cx="21" cy="21" fill="transparent" stroke="#E9D5FF" strokeWidth="6" strokeDasharray="25 75" strokeDashoffset="25"></circle>
              <circle r="15.9155" cx="21" cy="21" fill="transparent" stroke="#C084FC" strokeWidth="6" strokeDasharray="25 75" strokeDashoffset="0"></circle>
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-medium text-flowdesk-textGray">
            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-flowdesk-purple"></span> OVA <span className="ml-auto">4</span></div>
            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-pink-500"></span> MLE <span className="ml-auto">4</span></div>
            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> ABC <span className="ml-auto">3</span></div>
            <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> MM <span className="ml-auto">3</span></div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-flowdesk-textDark">SLA próximos a vencer</h3>
              <p className="text-xs text-flowdesk-textLight">Tickets que requieren atención inmediata</p>
            </div>
            <button className="text-xs font-semibold text-flowdesk-purple hover:underline">Ver todos →</button>
          </div>

          <div className="space-y-4">
            {SLATickets.map((t) => (
              <div key={t.code} className="flex items-center gap-4 p-3 border border-flowdesk-border rounded-xl hover:bg-flowdesk-bg/50 transition-all">
                <span className="bg-purple-100 text-flowdesk-purple text-[10px] font-bold px-2 py-1 rounded-lg font-mono">{t.code.split('-')[0]}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-flowdesk-textDark truncate">{t.code} {t.title}</p>
                  <p className="text-[11px] text-flowdesk-textLight truncate">Claro Educa • María Rodríguez</p>
                </div>
                <div className="w-24 bg-gray-100 h-2 rounded-full overflow-hidden hidden sm:block">
                  <div className="bg-flowdesk-purple h-full" style={{ width: `${t.progress}%` }}></div>
                </div>
                <span className="text-[11px] text-flowdesk-textLight font-mono">{t.progress}%</span>
                <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{t.tag}</span>
                <span className="bg-red-50 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">{t.days}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
