'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function Dashboard() {
  const [periodo, setPeriodo] = useState<'hoy' | 'semana' | 'mes'>('mes');

  // Datos de tickets vencidos
  const slaVencidos = [
    { id: 'OVA-125', prefijo: 'OVA', titulo: 'Liderazgo transformacional en equipos remotos', canal: 'Claro Educa', responsable: 'María Rodríguez', progress: 10, estado: 'Nuevo', dias: '19d vencido', colorEstado: 'text-blue-500 bg-blue-50 border-blue-100', colorBarra: 'bg-flowdesk-purple' },
    { id: 'RED-145', prefijo: 'RED', titulo: 'Análisis de datos con Excel avanzado', canal: 'Claro Educa', responsable: 'María Rodríguez', progress: 10, estado: 'Nuevo', dias: '19d vencido', colorEstado: 'text-blue-500 bg-blue-50 border-blue-100', colorBarra: 'bg-cyan-500' },
    { id: 'MLE-126', prefijo: 'MLE', titulo: 'Finanzas personales para colaboradores', canal: 'SENA Sofia Plus', responsable: 'Carlos Vega', progress: 45, estado: 'En producción', dias: '16d vencido', colorEstado: 'text-[#7C3AED] bg-purple-50 border-purple-100', colorBarra: 'bg-flowdesk-purple' },
    { id: 'OVA-146', prefijo: 'OVA', titulo: 'Comunicación asertiva en el trabajo', canal: 'SENA Sofia Plus', responsable: 'Carlos Vega', progress: 45, estado: 'En producción', dias: '16d vencido', colorEstado: 'text-[#7C3AED] bg-purple-50 border-purple-100', colorBarra: 'bg-flowdesk-purple' },
    { id: 'MM-129', prefijo: 'MM', titulo: 'Inteligencia emocional aplicada', canal: 'Bancolombia LMS', responsable: 'Sofía Ramírez', progress: 60, estado: 'Vencido', dias: '15d vencido', colorEstado: 'text-red-500 bg-red-50 border-red-100', colorBarra: 'bg-red-500' },
    { id: 'ABC-127', prefijo: 'ABC', titulo: 'Ciberseguridad básica nivel 1', canal: 'Universidad EAN', responsable: 'Laura Méndez', progress: 80, estado: 'QA', dias: '12d vencido', colorEstado: 'text-amber-500 bg-amber-50 border-amber-100', colorBarra: 'bg-amber-500' },
  ];

  // Datos del feed de actividades
  const actividades = [
    { icon: '⚡', colorBg: 'bg-purple-100 text-purple-600', text: 'Sistema generó consecutivo automático', code: 'OVA-138', time: 'hace 2 min' },
    { icon: '📤', colorBg: 'bg-blue-100 text-blue-600', text: 'Andrea L. subió entregable a', code: 'MLE-132', time: 'hace 18 min' },
    { icon: '⚡', colorBg: 'bg-purple-100 text-purple-600', text: 'Sistema creó ticket espejo en Jira para', code: 'ABC-127', time: 'hace 34 min' },
    { icon: '👤', colorBg: 'bg-pink-100 text-pink-600', text: 'Daniel Ortiz asignó responsable en', code: 'PRG-129', time: 'hace 1 h' },
    { icon: '⚠️', colorBg: 'bg-red-100 text-red-500', text: 'Sistema marcó SLA vencido en', code: 'LG-126', time: 'hace 2 h' },
    { icon: '✅', colorBg: 'bg-green-100 text-green-600', text: 'Camila P. completó QA de', code: 'MM-128', time: 'hace 3 h' },
    { icon: '⚡', colorBg: 'bg-purple-100 text-purple-600', text: 'Sistema calculó nuevas fechas SLA para', code: 'RED-130', time: 'hace 4 h' },
  ];

  return (
    <div className="space-y-8 animate-fade-in max-w-[1600px] mx-auto select-none">
      
      {/* SECCIÓN ENCABEZADO DE BIENVENIDA */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-flowdesk-textDark">Dashboard ejecutivo</h1>
          <p className="text-sm text-flowdesk-textGray mt-0.5">Visión general de tickets, SLA y producción en tiempo real</p>
        </div>

        {/* Filtros de periodo */}
        <div className="bg-white border border-flowdesk-border p-1.5 rounded-xl flex gap-1 text-xs font-semibold shadow-sm">
          <button
            onClick={() => setPeriodo('hoy')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${periodo === 'hoy' ? 'bg-flowdesk-purple text-white shadow-sm' : 'text-flowdesk-textGray hover:text-flowdesk-textDark'}`}
          >
            Hoy
          </button>
          <button
            onClick={() => setPeriodo('semana')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${periodo === 'semana' ? 'bg-flowdesk-purple text-white shadow-sm' : 'text-flowdesk-textGray hover:text-flowdesk-textDark'}`}
          >
            Semana
          </button>
          <button
            onClick={() => setPeriodo('mes')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${periodo === 'mes' ? 'bg-flowdesk-purple text-white shadow-sm' : 'text-flowdesk-textGray hover:text-flowdesk-textDark'}`}
          >
            Mes
          </button>
        </div>
      </div>

      {/* FILA DE INDICADORES (KPI CARDS) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* CARD 1: Tickets activos */}
        <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between h-36 relative overflow-hidden group hover:border-flowdesk-purple/30 transition-all">
          <div className="flex justify-between items-center">
            <span className="p-2.5 bg-flowdesk-purple/10 text-flowdesk-purple rounded-xl text-lg font-bold flex items-center justify-center">
              🎫
            </span>
            <span className="text-xs font-bold text-green-600 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full flex items-center gap-0.5">
              ↗ +12%
            </span>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-flowdesk-textDark tracking-tight">19</div>
            <div className="text-xs text-flowdesk-textGray mt-0.5 font-medium">Tickets activos</div>
          </div>
        </div>

        {/* CARD 2: SLA vencidos */}
        <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between h-36 relative overflow-hidden group hover:border-red-500/30 transition-all">
          <div className="flex justify-between items-center">
            <span className="p-2.5 bg-red-100 text-red-500 rounded-full text-lg font-bold flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </span>
            <span className="text-xs font-bold text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded-full flex items-center gap-0.5">
              ↘ -3
            </span>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-flowdesk-textDark tracking-tight">4</div>
            <div className="text-xs text-flowdesk-textGray mt-0.5 font-medium">SLA vencidos</div>
          </div>
        </div>

        {/* CARD 3: En producción */}
        <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between h-36 relative overflow-hidden group hover:border-flowdesk-purple/30 transition-all">
          <div className="flex justify-between items-center">
            <span className="p-2.5 bg-flowdesk-purple/10 text-flowdesk-purple rounded-xl text-lg font-bold flex items-center justify-center">
              ⚙️
            </span>
            <span className="text-xs font-bold text-flowdesk-purple bg-purple-50 border border-purple-100 px-2 py-0.5 rounded-full flex items-center gap-0.5">
              ↗ +5
            </span>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-flowdesk-textDark tracking-tight">5</div>
            <div className="text-xs text-flowdesk-textGray mt-0.5 font-medium">En producción</div>
          </div>
        </div>

        {/* CARD 4: SLA próximos a vencer */}
        <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between h-36 relative overflow-hidden group hover:border-amber-500/30 transition-all">
          <div className="flex justify-between items-center">
            <span className="p-2.5 bg-amber-100 text-amber-500 rounded-full text-lg font-bold flex items-center justify-center">
              ⏱️
            </span>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-flowdesk-textDark tracking-tight">3</div>
            <div className="text-xs text-flowdesk-textGray mt-0.5 font-medium">SLA próximos a vencer · Próximos 3 días</div>
          </div>
        </div>

      </div>

      {/* SECCIÓN INTERMEDIA: GRÁFICOS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* GRÁFICO: Producción semanal */}
        <div className="lg:col-span-2 bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-bold text-flowdesk-textDark text-base">Producción semanal</h3>
              <p className="text-xs text-flowdesk-textLight mt-0.5">Tickets por estado, últimas 6 semanas</p>
            </div>
            {/* Leyenda de la gráfica */}
            <div className="flex items-center gap-4 text-xs font-semibold">
              <div className="flex items-center gap-1.5 text-flowdesk-textGray">
                <span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED]"></span> Entregados
              </div>
              <div className="flex items-center gap-1.5 text-flowdesk-textGray">
                <span className="w-2.5 h-2.5 rounded-full bg-pink-500"></span> En curso
              </div>
              <div className="flex items-center gap-1.5 text-flowdesk-textGray">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-200"></span> Nuevas
              </div>
            </div>
          </div>

          {/* Área de dibujo de la gráfica SVG */}
          <div className="w-full h-[220px] relative mt-2">
            <svg className="w-full h-full" viewBox="0 0 600 220" preserveAspectRatio="none">
              <defs>
                {/* Gradientes para las áreas rellenas */}
                <linearGradient id="area-entregados" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.25"/>
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.00"/>
                </linearGradient>
                <linearGradient id="area-encurso" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EC4899" stopOpacity="0.15"/>
                  <stop offset="100%" stopColor="#EC4899" stopOpacity="0.00"/>
                </linearGradient>
              </defs>

              {/* Líneas de cuadrícula horizontales */}
              <line x1="40" y1="30" x2="580" y2="30" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="80" x2="580" y2="80" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="130" x2="580" y2="130" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="180" x2="580" y2="180" stroke="#E5E7EB" strokeWidth="1" />

              {/* Eje Y etiquetas */}
              <text x="25" y="34" fill="#94A3B8" fontSize="10" fontWeight="bold" textAnchor="end">20</text>
              <text x="25" y="84" fill="#94A3B8" fontSize="10" fontWeight="bold" textAnchor="end">15</text>
              <text x="25" y="134" fill="#94A3B8" fontSize="10" fontWeight="bold" textAnchor="end">10</text>
              <text x="25" y="184" fill="#94A3B8" fontSize="10" fontWeight="bold" textAnchor="end">5</text>

              {/* Rellenos de área primero */}
              {/* Área Entregados */}
              <path d="M 50 120 C 140 100, 160 70, 250 85 C 340 100, 360 40, 450 60 C 500 70, 520 85, 560 90 L 560 180 L 50 180 Z" fill="url(#area-entregados)" />
              {/* Área En curso */}
              <path d="M 50 145 C 140 160, 160 135, 250 140 C 340 145, 360 115, 450 110 C 500 108, 520 115, 560 122 L 560 180 L 50 180 Z" fill="url(#area-encurso)" />

              {/* Líneas de tendencia */}
              {/* Nuevas (Gris/Lila) */}
              <path d="M 50 165 C 140 170, 160 155, 250 152 C 340 150, 360 145, 450 138 C 500 135, 520 142, 560 148" fill="none" stroke="#C7D2FE" strokeWidth="2.5" strokeLinecap="round" />
              {/* En curso (Rosa) */}
              <path d="M 50 145 C 140 160, 160 135, 250 140 C 340 145, 360 115, 450 110 C 500 108, 520 115, 560 122" fill="none" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
              {/* Entregados (Morado) */}
              <path d="M 50 120 C 140 100, 160 70, 250 85 C 340 100, 360 40, 450 60 C 500 70, 520 85, 560 90" fill="none" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />

              {/* Eje X etiquetas */}
              <text x="50" y="205" fill="#94A3B8" fontSize="10" fontWeight="bold" textAnchor="middle">S18</text>
              <text x="150" y="205" fill="#94A3B8" fontSize="10" fontWeight="bold" textAnchor="middle">S19</text>
              <text x="250" y="205" fill="#94A3B8" fontSize="10" fontWeight="bold" textAnchor="middle">S20</text>
              <text x="350" y="205" fill="#94A3B8" fontSize="10" fontWeight="bold" textAnchor="middle">S21</text>
              <text x="450" y="205" fill="#94A3B8" fontSize="10" fontWeight="bold" textAnchor="middle">S22</text>
              <text x="550" y="205" fill="#94A3B8" fontSize="10" fontWeight="bold" textAnchor="middle">S23</text>
            </svg>
          </div>
        </div>

        {/* GRÁFICO: Mix de contenidos */}
        <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-flowdesk-textDark text-base">Mix de contenidos</h3>
            <p className="text-xs text-flowdesk-textLight mt-0.5">Distribución por tipo</p>
          </div>

          {/* Gráfico de semicírculo SVG */}
          <div className="flex justify-center relative py-6">
            <svg width="180" height="100" viewBox="0 0 200 110">
              {/* Segmento 1: OVA - Morado (4/24) = 30° -> de 180 a 150 */}
              <path d="M 20 100 A 80 80 0 0 1 30.7 60" fill="none" stroke="#7C3AED" strokeWidth="22" strokeLinecap="round" />
              {/* Segmento 2: MLE - Rosa (4/24) = 30° -> de 150 a 120 */}
              <path d="M 37.5 53.5 A 80 80 0 0 1 60 30.7" fill="none" stroke="#EC4899" strokeWidth="22" strokeLinecap="round" />
              {/* Segmento 3: ABC - Azul (4/24) = 30° -> de 120 a 90 */}
              <path d="M 68.5 26.5 A 80 80 0 0 1 100 20" fill="none" stroke="#3B82F6" strokeWidth="22" strokeLinecap="round" />
              {/* Segmento 4: LG - Naranja (3/24) = 22.5° -> de 90 a 67.5 */}
              <path d="M 108 20.5 A 80 80 0 0 1 138.3 30.7" fill="none" stroke="#F59E0B" strokeWidth="22" strokeLinecap="round" />
              {/* Segmento 5: MM - Violeta (3/24) = 22.5° -> de 67.5 a 45 */}
              <path d="M 145 35.5 A 80 80 0 0 1 169.3 53.5" fill="none" stroke="#8B5CF6" strokeWidth="22" strokeLinecap="round" />
              {/* Segmento 6: PRG - Rojo (3/24) = 22.5° -> de 45 a 22.5 */}
              <path d="M 174.5 60 A 80 80 0 0 1 189.3 78.3" fill="none" stroke="#EF4444" strokeWidth="22" strokeLinecap="round" />
              {/* Segmento 7: RED - Cyan (3/24) = 22.5° -> de 22.5 a 0 */}
              <path d="M 191.5 83.5 A 80 80 0 0 1 180 100" fill="none" stroke="#06B6D4" strokeWidth="22" strokeLinecap="round" />

              {/* Textos en el centro del semicírculo */}
              <text x="100" y="85" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0F172A">24</text>
              <text x="100" y="100" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#94A3B8" letterSpacing="0.05em" className="uppercase">Mallas</text>
            </svg>
          </div>

          {/* Tabla de leyenda de contenidos */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[11px] font-semibold text-flowdesk-textGray border-t border-flowdesk-border pt-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED]"></span> OVA <span className="text-flowdesk-textLight ml-auto font-mono">4</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-500"></span> MLE <span className="text-flowdesk-textLight ml-auto font-mono">4</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]"></span> ABC <span className="text-flowdesk-textLight ml-auto font-mono">4</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> LG <span className="text-flowdesk-textLight ml-auto font-mono">3</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> MM <span className="text-flowdesk-textLight ml-auto font-mono">3</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> PRG <span className="text-flowdesk-textLight ml-auto font-mono">3</span>
            </div>
            <div className="flex items-center gap-2 col-span-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500"></span> RED <span className="text-flowdesk-textLight ml-auto font-mono">3</span>
            </div>
          </div>
        </div>

      </div>

      {/* SECCIÓN INFERIOR: TABLA DE ALERTAS Y FEED DE ACTIVIDAD */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* TABLA: SLA próximos a vencer */}
        <div className="lg:col-span-2 bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-flowdesk-textDark text-base">SLA próximos a vencer</h3>
              <p className="text-xs text-flowdesk-textLight mt-0.5">Tickets que requieren atención inmediata</p>
            </div>
            <Link href="/tickets" className="text-xs font-bold text-flowdesk-purple hover:underline flex items-center gap-1">
              Ver todos <span>→</span>
            </Link>
          </div>

          <div className="space-y-3.5">
            {slaVencidos.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center gap-4 p-3.5 border border-flowdesk-border rounded-2xl hover:bg-flowdesk-bg/50 transition-all group cursor-pointer"
              >
                {/* Consecutivo Prefix Badge */}
                <span className="bg-flowdesk-bg border border-flowdesk-border text-flowdesk-textDark text-[10px] font-extrabold px-2.5 py-1.5 rounded-xl font-mono min-w-[50px] text-center shadow-xs">
                  {ticket.prefijo}
                </span>

                {/* Info principal */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-extrabold text-flowdesk-textDark truncate group-hover:text-flowdesk-purple transition-all">
                    {ticket.id} {ticket.titulo}
                  </h4>
                  <p className="text-[10px] text-flowdesk-textLight font-semibold mt-1">
                    {ticket.canal} • <span className="text-flowdesk-textGray font-bold">{ticket.responsable}</span>
                  </p>
                </div>

                {/* Progress bar */}
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-flowdesk-bg border border-flowdesk-border h-2 rounded-full overflow-hidden hidden sm:block">
                    <div className={`${ticket.colorBarra} h-full rounded-full`} style={{ width: `${ticket.progress}%` }}></div>
                  </div>
                  <span className="text-[10px] text-flowdesk-textGray font-bold font-mono w-8 text-right">
                    {ticket.progress}%
                  </span>
                </div>

                {/* Estado */}
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${ticket.colorEstado} min-w-[90px] text-center`}>
                  • {ticket.estado}
                </span>

                {/* Días vencido */}
                <span className="bg-red-50 text-red-500 border border-red-100 text-[10px] font-bold px-2.5 py-1 rounded-full font-mono shadow-2xs whitespace-nowrap">
                  {ticket.dias}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* FEED: Actividad reciente */}
        <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-flowdesk-textDark text-base">Actividad reciente</h3>
            <div className="flex items-center gap-1.5 border border-flowdesk-purple/10 bg-flowdesk-purple/5 px-2 py-1 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-flowdesk-purple opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-flowdesk-purple"></span>
              </span>
              <span className="text-[10px] font-bold text-flowdesk-purple uppercase tracking-wider">Live</span>
            </div>
          </div>

          {/* Lista de actividades */}
          <div className="space-y-4 flex-1">
            {actividades.map((act, index) => (
              <div key={index} className="flex gap-3 text-xs leading-tight relative">
                {/* Línea conectora vertical entre los círculos de actividad */}
                {index < actividades.length - 1 && (
                  <div className="absolute left-[17px] top-9 w-0.5 h-7 bg-flowdesk-border/60 z-0"></div>
                )}
                
                {/* Icono de actividad */}
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 shadow-2xs z-10 ${act.colorBg}`}>
                  {act.icon}
                </div>

                {/* Texto */}
                <div className="flex flex-col pt-0.5">
                  <p className="text-flowdesk-textDark text-[11px] font-semibold">
                    {act.text} <span className="text-flowdesk-purple font-bold font-mono">{act.code}</span>
                  </p>
                  <span className="text-[10px] text-flowdesk-textLight font-semibold mt-1">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
