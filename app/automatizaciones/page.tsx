'use client';

import React, { useState } from 'react';

interface ReglaNomenclatura {
  id: string;
  tipo: string;
  prefijo: string;
  activo: boolean;
  formato: string;
  ultimoNumero: number;
}

interface ReglaSLA {
  id: string;
  prioridad: string;
  canal: string;
  diasSLA: number;
  activo: boolean;
}

export default function AutomatizacionesPage() {
  // Estado para las mallas de nomenclatura
  const [reglasNomenclatura, setReglasNomenclatura] = useState<ReglaNomenclatura[]>([
    { id: '1', tipo: 'Objetos Virtuales de Aprendizaje', prefijo: 'OVA', activo: true, formato: 'PREFIJO-CONSECUTIVO-AÑO', ultimoNumero: 146 },
    { id: '2', tipo: 'Micro-Learning Experience', prefijo: 'MLE', activo: true, formato: 'PREFIJO-CONSECUTIVO-AÑO', ultimoNumero: 126 },
    { id: '3', tipo: 'Aprendizaje Basado en Casos', prefijo: 'ABC', activo: true, formato: 'PREFIJO-CONSECUTIVO-AÑO', ultimoNumero: 127 },
    { id: '4', tipo: 'Lecciones Guiadas', prefijo: 'LG', activo: false, formato: 'PREFIJO-CONSECUTIVO-AÑO', ultimoNumero: 128 },
    { id: '5', tipo: 'Material Multimedia', prefijo: 'MM', activo: true, formato: 'PREFIJO-CONSECUTIVO-AÑO', ultimoNumero: 129 },
    { id: '6', tipo: 'Redes y Soporte', prefijo: 'RED', activo: true, formato: 'PREFIJO-CONSECUTIVO-AÑO', ultimoNumero: 130 },
  ]);

  // Estado para las reglas de SLA
  const [reglasSLA, setReglasSLA] = useState<ReglaSLA[]>([
    { id: '1', prioridad: 'Critica', canal: 'Claro Corporativo', diasSLA: 3, activo: true },
    { id: '2', prioridad: 'Alta', canal: 'Claro Educa', diasSLA: 8, activo: true },
    { id: '3', prioridad: 'Media', canal: 'SENA Sofia Plus', diasSLA: 12, activo: true },
    { id: '4', prioridad: 'Baja', canal: 'Bancolombia LMS', diasSLA: 15, activo: true },
  ]);

  const toggleNomenclatura = (id: string) => {
    setReglasNomenclatura(prev => 
      prev.map(r => r.id === id ? { ...r, activo: !r.activo } : r)
    );
  };

  const toggleSLA = (id: string) => {
    setReglasSLA(prev => 
      prev.map(r => r.id === id ? { ...r, activo: !r.activo } : r)
    );
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-[1600px] mx-auto select-none">
      
      {/* HEADER DE LA SECCIÓN */}
      <div>
        <h1 className="text-2xl font-bold text-flowdesk-textDark">Automatizaciones</h1>
        <p className="text-sm text-flowdesk-textGray mt-0.5">Define reglas inteligentes de nomenclatura, cálculo de SLA y flujos de trabajo automático.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* PANEL: REGLAS DE CONSECUTIVO Y NOMENCLATURA */}
        <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="mb-6">
            <h3 className="font-extrabold text-flowdesk-textDark text-base flex items-center gap-2">
              <span className="text-[#7C3AED]">⚡</span> Generación de Consecutivos
            </h3>
            <p className="text-xs text-flowdesk-textLight mt-0.5">Asignación automática de prefijos según el tipo de contenido académico</p>
          </div>

          <div className="space-y-4">
            {reglasNomenclatura.map((regla) => (
              <div 
                key={regla.id} 
                className={`p-4 border rounded-2xl transition-all flex items-center justify-between ${
                  regla.activo ? 'border-flowdesk-purple/20 bg-flowdesk-purple/2xs' : 'border-flowdesk-border bg-slate-50/50 opacity-70'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold border font-mono ${
                      regla.activo ? 'bg-flowdesk-purple/10 text-[#7C3AED] border-flowdesk-purple/20' : 'bg-slate-200 text-slate-500 border-slate-300'
                    }`}>
                      {regla.prefijo}
                    </span>
                    <h4 className="text-xs font-bold text-flowdesk-textDark">{regla.tipo}</h4>
                  </div>
                  <div className="text-[10px] text-flowdesk-textLight mt-1.5 font-semibold">
                    Formato: <span className="font-mono text-flowdesk-textGray">{regla.formato}</span> • Último: <span className="font-mono text-flowdesk-purple font-bold">{regla.prefijo}-{regla.ultimoNumero}</span>
                  </div>
                </div>

                {/* Toggle switch */}
                <button 
                  onClick={() => toggleNomenclatura(regla.id)}
                  className={`w-10 h-6 rounded-full p-1 transition-colors relative focus:outline-none cursor-pointer ${
                    regla.activo ? 'bg-[#7C3AED]' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform transform ${
                    regla.activo ? 'translate-x-4' : 'translate-x-0'
                  }`}></div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* PANEL: REGLAS DE SLA Y PLAZOS */}
        <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="mb-6">
            <h3 className="font-extrabold text-flowdesk-textDark text-base flex items-center gap-2">
              <span className="text-red-500">⏱️</span> Reglas de Tiempos y SLA
            </h3>
            <p className="text-xs text-flowdesk-textLight mt-0.5">Cálculo de fechas límites de entrega según la prioridad y el canal del cliente</p>
          </div>

          <div className="space-y-4">
            {reglasSLA.map((regla) => (
              <div 
                key={regla.id} 
                className={`p-4 border rounded-2xl transition-all flex items-center justify-between ${
                  regla.activo ? 'border-red-100 bg-red-50/2xs' : 'border-flowdesk-border bg-slate-50/50 opacity-70'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      regla.prioridad === 'Critica' ? 'text-red-500 bg-red-50 border-red-100' :
                      regla.prioridad === 'Alta' ? 'text-amber-500 bg-amber-50 border-amber-100' :
                      'text-blue-500 bg-blue-50 border-blue-100'
                    }`}>
                      {regla.prioridad}
                    </span>
                    <h4 className="text-xs font-bold text-flowdesk-textDark">{regla.canal}</h4>
                  </div>
                  <div className="text-[10px] text-flowdesk-textLight mt-1.5 font-semibold">
                    Tiempo de atención asignado: <span className="font-mono text-red-500 font-bold">{regla.diasSLA} días hábiles</span>
                  </div>
                </div>

                {/* Toggle switch */}
                <button 
                  onClick={() => toggleSLA(regla.id)}
                  className={`w-10 h-6 rounded-full p-1 transition-colors relative focus:outline-none cursor-pointer ${
                    regla.activo ? 'bg-red-500' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform transform ${
                    regla.activo ? 'translate-x-4' : 'translate-x-0'
                  }`}></div>
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* SECCIÓN ADICIONAL: ASIGNACIÓN AUTOMÁTICA */}
      <div className="bg-white border border-flowdesk-border rounded-2xl p-6 shadow-sm">
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h3 className="font-extrabold text-flowdesk-textDark text-base flex items-center gap-2">
              <span className="text-[#3B82F6]">👤</span> Asignación Automática de Analistas
            </h3>
            <p className="text-xs text-flowdesk-textLight mt-0.5">Asigna el responsable del ticket basándose en el tipo de contenido o cliente</p>
          </div>
          <button className="bg-flowdesk-purple text-white text-[11px] font-bold px-3 py-1.5 rounded-xl shadow-sm hover:bg-flowdesk-purple/90 transition-all cursor-pointer">
            + Agregar Regla
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-flowdesk-border bg-flowdesk-bg/30 text-flowdesk-textGray font-bold uppercase text-[9px] tracking-wider">
                <th className="p-3">Condición</th>
                <th className="p-3">Canal / Cliente</th>
                <th className="p-3">Responsable Asignado</th>
                <th className="p-3">Analista / Productor</th>
                <th className="p-3 text-center">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-flowdesk-border/60 font-semibold text-flowdesk-textDark">
              <tr className="hover:bg-flowdesk-bg/20">
                <td className="p-3"><span className="font-mono bg-purple-50 text-purple-600 border border-purple-100 px-1.5 py-0.5 rounded text-[10px]">OVA</span> o <span className="font-mono bg-cyan-50 text-cyan-600 border border-cyan-100 px-1.5 py-0.5 rounded text-[10px]">RED</span></td>
                <td className="p-3 text-flowdesk-textGray">Claro Educa</td>
                <td className="p-3">Daniel Ortiz</td>
                <td className="p-3">María Rodríguez</td>
                <td className="p-3 text-center"><span className="bg-green-50 text-green-500 border border-green-100 px-2 py-0.5 rounded-full text-[10px] font-bold">• Activo</span></td>
              </tr>
              <tr className="hover:bg-flowdesk-bg/20">
                <td className="p-3"><span className="font-mono bg-pink-50 text-pink-600 border border-pink-100 px-1.5 py-0.5 rounded text-[10px]">MLE</span> o <span className="font-mono bg-violet-50 text-violet-600 border border-violet-100 px-1.5 py-0.5 rounded text-[10px]">MM</span></td>
                <td className="p-3 text-flowdesk-textGray">SENA Sofia Plus</td>
                <td className="p-3">Paula Henao</td>
                <td className="p-3">Carlos Vega</td>
                <td className="p-3 text-center"><span className="bg-green-50 text-green-500 border border-green-100 px-2 py-0.5 rounded-full text-[10px] font-bold">• Activo</span></td>
              </tr>
              <tr className="hover:bg-flowdesk-bg/20">
                <td className="p-3"><span className="font-mono bg-blue-50 text-blue-600 border border-blue-100 px-1.5 py-0.5 rounded text-[10px]">ABC</span></td>
                <td className="p-3 text-flowdesk-textGray">Universidad EAN</td>
                <td className="p-3">Juan Restrepo</td>
                <td className="p-3">Laura Méndez</td>
                <td className="p-3 text-center"><span className="bg-green-50 text-green-500 border border-green-100 px-2 py-0.5 rounded-full text-[10px] font-bold">• Activo</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}