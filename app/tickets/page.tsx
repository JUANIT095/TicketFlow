'use client';

import React, { useState } from 'react';

// Estructura de tipado simulada para control de datos en TypeScript
interface TicketMalla {
  id: string;
  consecutivo: string;
  tipoContenido: 'OVA' | 'MLE' | 'ABC' | 'GAC';
  solicitante: string;
  fechaIngreso: string;
  slaEntrega: string;
  estado: 'Pendiente' | 'En Proceso' | 'Validado' | 'Retrasado';
}

/**
 * COMPONENTE: BANDEJA DE TICKETS Y CASOS MALLA
 * Muestra la grilla operacional con los consecutivos calculados, el tipo de contenido
 * académico y el estado del SLA según las reglas del motor de automatización.
 */
export default function BandejaTickets() {
  // Datos ficticios basados en la operación real de BSupport para Claro
  const [tickets] = useState<TicketMalla[]>([
    { id: 'TK-4829', consecutivo: 'OVA-042-2026', tipoContenido: 'OVA', solicitante: 'Carlos Mendoza (Claro Hogar)', fechaIngreso: '2026-05-25', slaEntrega: '2026-05-27', estado: 'En Proceso' },
    { id: 'TK-4830', consecutivo: 'MLE-108-2026', tipoContenido: 'MLE', solicitante: 'Diana Estepa (Claro Móvil)', fechaIngreso: '2026-05-24', slaEntrega: '2026-05-26', estado: 'Retrasado' },
    { id: 'TK-4831', consecutivo: 'ABC-015-2026', tipoContenido: 'ABC', solicitante: 'Área de Experiencia (DI)', fechaIngreso: '2026-05-26', slaEntrega: '2026-05-29', estado: 'Pendiente' },
    { id: 'TK-4832', consecutivo: 'GAC-089-2026', tipoContenido: 'GAC', solicitante: 'Formación Corporativa', fechaIngreso: '2026-05-22', slaEntrega: '2026-05-25', estado: 'Validado' },
  ]);

  // Función utilitaria para asignar colores premium a las etiquetas de estado
  const obtenerEstiloEstado = (estado: TicketMalla['estado']) => {
    switch (estado) {
      case 'Validado': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'En Proceso': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Retrasado': return 'bg-red-500/10 text-red-400 border-red-500/20 efecto-pulso-lento';
      default: return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
    }
  };

  return (
    <div className="animate-fade-in">
      
      {/* SECCIÓN DE ENCABEZADO */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bandeja de Tickets</h1>
          <p className="text-ticketflow-textGray mt-1">
            Monitoreo y asignación de códigos consecutivos para la mallas de aprendizaje Claro.
          </p>
        </div>
        
        {/* Barra de utilidades rápidas */}
        <div className="flex items-center gap-3">
          <span className="text-xs bg-ticketflow-card border border-ticketflow-border px-3 py-2 rounded-xl text-ticketflow-textGray font-mono">
            Total: {tickets.length} solicitudes
          </span>
        </div>
      </div>

      {/* CONTENEDOR DE LA TABLA (MALLA OPERATIVA) */}
      <div className="bg-ticketflow-card border border-ticketflow-border rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            
            {/* ENCABEZADOS DE LA GRILLA */}
            <thead>
              <tr className="border-b border-ticketflow-border bg-[#15151A]">
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-ticketflow-textGray">ID Freshdesk</th>
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-ticketflow-textGray">Consecutivo Malla</th>
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-ticketflow-textGray">Tipo</th>
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-ticketflow-textGray">Solicitante</th>
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-ticketflow-textGray">Ingreso</th>
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-ticketflow-textGray">SLA Entrega</th>
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-ticketflow-textGray text-center">Estado</th>
              </tr>
            </thead>
            
            {/* CUERPO DE DATOS */}
            <tbody className="divide-y divide-ticketflow-border/50 text-sm">
              {tickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-white/2 transition-colors group">
                  
                  {/* ID */}
                  <td className="p-4 font-mono font-medium text-white/90">{ticket.id}</td>
                  
                  {/* Consecutivo Calculado Automáticamente */}
                  <td className="p-4 font-mono text-ticketflow-purple font-semibold">{ticket.consecutivo}</td>
                  
                  {/* Tipo de Contenido */}
                  <td className="p-4">
                    <span className="bg-white/5 border border-white/10 px-2 py-0.5 rounded text-[11px] font-bold font-mono">
                      {ticket.tipoContenido}
                    </span>
                  </td>
                  
                  {/* Nombre del Solicitante */}
                  <td className="p-4 text-white/80 group-hover:text-white transition-colors">{ticket.solicitante}</td>
                  
                  {/* Fechas de Gestión */}
                  <td className="p-4 text-ticketflow-textGray text-xs">{ticket.fechaIngreso}</td>
                  <td className="p-4 text-ticketflow-textGray text-xs font-medium">{ticket.slaEntrega}</td>
                  
                  {/* Insignia Dinámica de Estado */}
                  <td className="p-4 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${obtenerEstiloEstado(ticket.estado)}`}>
                      {ticket.estado}
                    </span>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
}