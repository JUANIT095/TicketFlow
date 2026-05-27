'use client';

import React from 'react';

export default function DashboardEjecutivo() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* HEADER DE BIENVENIDA */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-flowdesk-textDark">Dashboard ejecutivo</h1>
          <p className="text-sm text-flowdesk-textGray mt-0.5">Visión general de tickets, SLA y producción en tiempo real</p>
        </div>
        {/* Filtro de tiempo superior */}
        <div className="bg-white border border-flowdesk-border p-1 rounded-xl flex gap-1 text-xs font-semibold shadow-sm">
          <button className="px-3 py-1.5 rounded-lg text-flowdesk-textGray hover:text-flowdesk-textDark">Hoy</button>
          <button className="px-3 py-1.5 rounded-lg text-flowdesk-textGray hover:text-flowdesk-textDark">Semana</button>
          <button className="px-3 py-1.5 bg-flowdesk-purple text-white rounded-lg shadow-sm">Mes</button>
        </div>
      </div>

      {/* FILA DE INDICADORES (KPI CARDS) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* CARD 1 */}
        <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between h-36">
          <div className="flex justify-between items-center">
            <span className="p-2 bg-flowdesk-purple/10 text-flowdesk-purple rounded-xl text-lg">🎫</span>
            <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded-full">↗ +12%</span>
          </div>
          <div>
            <div className="text-3xl font-bold text-flowdesk-textDark">19</div>
            <div className="text-xs text-flowdesk-textGray mt-0.5">Tickets activos</div>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between h-36">
          <div className="flex justify-between items-center">
            <span className="p-2 bg-red-100 text-red-500 rounded-xl text-lg">⚠️</span>
            <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">↘ -3</span>
          </div>
          <div>
            <div className="text-3xl font-bold text-flowdesk-textDark">4</div>
            <div className="text-xs text-flowdesk-textGray mt-0.5">SLA vencidos</div>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between h-36">
          <div className="flex justify-between items-center">
            <span className="p-2 bg-purple-100 text-purple-600 rounded-xl text-lg">⚙️</span>
            <span className="text-xs font-bold text-flowdesk-purple bg-purple-50 px-2 py-0.5 rounded-full">↗ +5</span>
          </div>
          <div>
            <div className="text-3xl font-bold text-flowdesk-textDark">5</div>
            <div className="text-xs text-flowdesk-textGray mt-0.5">En producción</div>
          </div>
        </div>

        {/* CARD 4 */}
        <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between h-36">
          <div className="flex justify-between items-center">
            <span className="p-2 bg-amber-100 text-amber-500 rounded-xl text-lg">⏰</span>
          </div>
          <div>
            <div className="text-3xl font-bold text-flowdesk-textDark">3</div>
            <div className="text-xs text-flowdesk-textGray mt-0.5">SLA próximos a vencer (3 días)</div>
          </div>
        </div>
      </div>

      {/* SECCIÓN INTERMEDIA: GRÁFICA Y MIX DE CONTENIDOS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* MIX DE CONTENIDOS (Donut Chart Simulada) */}
        <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-flowdesk-textDark text-base">Mix de contenidos</h3>
            <p className="text-xs text-flowdesk-textLight mt-0.5">Distribución por tipo</p>
          </div>
          
          {/* Anillo visual centrado */}
          <div className="my-6 flex justify-center">
            <div className="w-32 h-32 rounded-full border-14 border-flowdesk-purple border-t-cyan-400 border-r-pink-500 flex items-center justify-center font-bold text-xs text-flowdesk-textGray shadow-inner">
              Mallas
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium text-flowdesk-textGray">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-flowdesk-purple"></span> OVA <span className="text-flowdesk-textLight ml-auto">4</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-500"></span> MLE <span className="text-flowdesk-textLight ml-auto">4</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> ABC <span className="text-flowdesk-textLight ml-auto">4</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> MM <span className="text-flowdesk-textLight ml-auto">3</span>
            </div>
          </div>
        </div>

        {/* SLA PRÓXIMOS A VENCER */}
        <div className="lg:col-span-2 bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-flowdesk-textDark text-base">SLA próximos a vencer</h3>
              <p className="text-xs text-flowdesk-textLight mt-0.5">Tickets que requieren atención inmediata</p>
            </div>
            <button className="text-xs font-semibold text-flowdesk-purple hover:underline">Ver todos →</button>
          </div>

          {/* LISTA DE TICKETS DE ALERTA */}
          <div className="space-y-4">
            {/* Fila 1 */}
            <div className="flex items-center gap-4 p-3 border border-flowdesk-border rounded-xl hover:bg-flowdesk-bg/50 transition-all">
              <span className="bg-purple-100 text-flowdesk-purple text-[10px] font-bold px-2 py-1 rounded-lg font-mono">OVA</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-flowdesk-textDark truncate">OVA-125 Liderazgo transformacional en equipos remotos</p>
                <p className="text-[11px] text-flowdesk-textLight truncate">Claro Educa • María Rodríguez</p>
              </div>
              <div className="w-24 bg-gray-100 h-2 rounded-full overflow-hidden hidden sm:block">
                <div className="bg-flowdesk-purple h-full w-[10%]"></div>
              </div>
              <span className="text-[11px] text-flowdesk-textLight font-mono">10%</span>
              <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full">Nuevo</span>
              <span className="bg-red-50 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">19d vencido</span>
            </div>

            {/* Fila 2 */}
            <div className="flex items-center gap-4 p-3 border border-flowdesk-border rounded-xl hover:bg-flowdesk-bg/50 transition-all">
              <span className="bg-cyan-100 text-cyan-600 text-[10px] font-bold px-2 py-1 rounded-lg font-mono">RED</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-flowdesk-textDark truncate">RED-145 Análisis de datos con Excel avanzado</p>
                <p className="text-[11px] text-flowdesk-textLight truncate">Claro Educa • María Rodríguez</p>
              </div>
              <div className="w-24 bg-gray-100 h-2 rounded-full overflow-hidden hidden sm:block">
                <div className="bg-flowdesk-purple h-full w-[15%]"></div>
              </div>
              <span className="text-[11px] text-flowdesk-textLight font-mono">15%</span>
              <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full">Nuevo</span>
              <span className="bg-red-50 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">19d vencido</span>
            </div>

            {/* Fila 3 */}
            <div className="flex items-center gap-4 p-3 border border-flowdesk-border rounded-xl hover:bg-flowdesk-bg/50 transition-all">
              <span className="bg-pink-100 text-pink-600 text-[10px] font-bold px-2 py-1 rounded-lg font-mono">MLE</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-flowdesk-textDark truncate">MLE-126 Finanzas personales para colaboradores</p>
                <p className="text-[11px] text-flowdesk-textLight truncate">SENA Sofia Plus • Carlos Vega</p>
              </div>
              <div className="w-24 bg-gray-100 h-2 rounded-full overflow-hidden hidden sm:block">
                <div className="bg-flowdesk-purple h-full w-[45%]"></div>
              </div>
              <span className="text-[11px] text-flowdesk-textLight font-mono">45%</span>
              <span className="bg-purple-50 text-flowdesk-purple text-[10px] font-bold px-2 py-0.5 rounded-full">En producción</span>
              <span className="bg-red-50 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">16d vencido</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}