'use client';

import React, { useState, useMemo } from 'react';

// Estructura de datos completa para simular la grilla de la captura de pantalla
interface Ticket {
  id: string;
  consecutivo: string;
  freshdeskId: string;
  titulo: string;
  asignadoFecha: string;
  tipo: 'OVA' | 'MLE' | 'ABC' | 'LG' | 'MM' | 'RED' | 'PRG';
  canal: string;
  responsableIniciales: string;
  responsableNombre: string;
  analistaNombre: string;
  estado: 'Nuevo' | 'En producción' | 'QA' | 'Entregado' | 'Vencido';
  prioridad: 'Baja' | 'Media' | 'Alta' | 'Critica';
  progreso: number;
  slaDias: string;
}

const TICKETS_INICIALES: Ticket[] = [
  {
    id: '1',
    consecutivo: 'OVA-125',
    freshdeskId: '#FD-48210',
    titulo: 'Liderazgo transformacional en equipos remotos',
    asignadoFecha: 'Asignado 2026-05-02',
    tipo: 'OVA',
    canal: 'Claro Educa',
    responsableIniciales: 'DO',
    responsableNombre: 'Daniel Ortiz',
    analistaNombre: 'María Rodríguez',
    estado: 'Nuevo',
    prioridad: 'Baja',
    progreso: 10,
    slaDias: '19d vencido'
  },
  {
    id: '2',
    consecutivo: 'MLE-126',
    freshdeskId: '#FD-48211',
    titulo: 'Finanzas personales para colaboradores',
    asignadoFecha: 'Asignado 2026-05-03',
    tipo: 'MLE',
    canal: 'SENA Sofia Plus',
    responsableIniciales: 'PH',
    responsableNombre: 'Paula Henao',
    analistaNombre: 'Carlos Vega',
    estado: 'En producción',
    prioridad: 'Critica',
    progreso: 45,
    slaDias: '16d vencido'
  },
  {
    id: '3',
    consecutivo: 'ABC-127',
    freshdeskId: '#FD-48212',
    titulo: 'Ciberseguridad básica nivel 1',
    asignadoFecha: 'Asignado 2026-05-04',
    tipo: 'ABC',
    canal: 'Universidad EAN',
    responsableIniciales: 'JR',
    responsableNombre: 'Juan Restrepo',
    analistaNombre: 'Laura Méndez',
    estado: 'QA',
    prioridad: 'Alta',
    progreso: 80,
    slaDias: '12d vencido'
  },
  {
    id: '4',
    consecutivo: 'LG-128',
    freshdeskId: '#FD-48213',
    titulo: 'Servicio al cliente y fidelización Claro',
    asignadoFecha: 'Asignado 2026-05-05',
    tipo: 'LG',
    canal: 'Politécnico GC',
    responsableIniciales: 'DO',
    responsableNombre: 'Daniel Ortiz',
    analistaNombre: 'Andrés Torres',
    estado: 'Entregado',
    prioridad: 'Media',
    progreso: 100,
    slaDias: '7d vencido'
  },
  {
    id: '5',
    consecutivo: 'MM-129',
    freshdeskId: '#FD-48214',
    titulo: 'Inteligencia emocional aplicada al trabajo',
    asignadoFecha: 'Asignado 2026-05-06',
    tipo: 'MM',
    canal: 'Bancolombia LMS',
    responsableIniciales: 'PH',
    responsableNombre: 'Paula Henao',
    analistaNombre: 'Sofía Ramírez',
    estado: 'Vencido',
    prioridad: 'Baja',
    progreso: 60,
    slaDias: '15d vencido'
  },
  {
    id: '6',
    consecutivo: 'RED-130',
    freshdeskId: '#FD-48215',
    titulo: 'Configuración de redes y switches corporativos',
    asignadoFecha: 'Asignado 2026-05-07',
    tipo: 'RED',
    canal: 'Claro Corporativo',
    responsableIniciales: 'JR',
    responsableNombre: 'Juan Restrepo',
    analistaNombre: 'Laura Méndez',
    estado: 'Nuevo',
    prioridad: 'Media',
    progreso: 15,
    slaDias: '19d vencido'
  },
  {
    id: '7',
    consecutivo: 'PRG-131',
    freshdeskId: '#FD-48216',
    titulo: 'Introducción al desarrollo web full stack',
    asignadoFecha: 'Asignado 2026-05-08',
    tipo: 'PRG',
    canal: 'Claro Educa',
    responsableIniciales: 'DO',
    responsableNombre: 'Daniel Ortiz',
    analistaNombre: 'María Rodríguez',
    estado: 'En producción',
    prioridad: 'Alta',
    progreso: 50,
    slaDias: '8d vencido'
  }
];

export default function BandejaTickets() {
  const [tickets, setTickets] = useState<Ticket[]>(TICKETS_INICIALES);
  
  // Estados de filtros
  const [tabActiva, setTabActiva] = useState<'Todos' | 'Nuevo' | 'En producción' | 'QA' | 'Entregado' | 'Vencido'>('Todos');
  const [busqueda, setBusqueda] = useState('');
  const [filtroTipo, setFiltroTipo] = useState<string>('Todos');
  const [filtroPrioridad, setFiltroPrioridad] = useState<string>('Todos');
  const [selectedTickets, setSelectedTickets] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Estado para el modal de nuevo ticket
  const [modalAbierto, setModalAbierto] = useState(false);
  const [nuevoTicket, setNuevoTicket] = useState({
    consecutivo: '',
    freshdeskId: '',
    titulo: '',
    tipo: 'OVA' as Ticket['tipo'],
    canal: 'Claro Educa',
    responsableNombre: 'Daniel Ortiz',
    responsableIniciales: 'DO',
    analistaNombre: 'María Rodríguez',
    estado: 'Nuevo' as Ticket['estado'],
    prioridad: 'Baja' as Ticket['prioridad'],
    progreso: 10,
    slaDias: '19d vencido'
  });

  // Conteo de items para las pestañas
  const conteos = useMemo(() => {
    return {
      Todos: tickets.length,
      Nuevo: tickets.filter(t => t.estado === 'Nuevo').length,
      'En producción': tickets.filter(t => t.estado === 'En producción').length,
      QA: tickets.filter(t => t.estado === 'QA').length,
      Entregado: tickets.filter(t => t.estado === 'Entregado').length,
      Vencido: tickets.filter(t => t.estado === 'Vencido').length,
    };
  }, [tickets]);

  // Selección individual
  const toggleSelectTicket = (id: string) => {
    setSelectedTickets(prev => 
      prev.includes(id) ? prev.filter(tId => tId !== id) : [...prev, id]
    );
  };

  // Selección masiva
  const toggleSelectAll = (filteredIds: string[]) => {
    if (selectedTickets.length === filteredIds.length) {
      setSelectedTickets([]);
    } else {
      setSelectedTickets(filteredIds);
    }
  };

  // Función para ordenar por Consecutivo
  const toggleSort = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  // Filtrado y búsqueda de datos
  const filteredTickets = useMemo(() => {
    let result = [...tickets];

    // Filtro de pestaña
    if (tabActiva !== 'Todos') {
      result = result.filter(t => t.estado === tabActiva);
    }

    // Filtro de búsqueda
    if (busqueda.trim() !== '') {
      const q = busqueda.toLowerCase();
      result = result.filter(t => 
        t.titulo.toLowerCase().includes(q) || 
        t.consecutivo.toLowerCase().includes(q) || 
        t.freshdeskId.toLowerCase().includes(q) ||
        t.analistaNombre.toLowerCase().includes(q)
      );
    }

    // Filtro por dropdown Tipo
    if (filtroTipo !== 'Todos') {
      result = result.filter(t => t.tipo === filtroTipo);
    }

    // Filtro por dropdown Prioridad
    if (filtroPrioridad !== 'Todos') {
      result = result.filter(t => t.prioridad === filtroPrioridad);
    }

    // Ordenar por Consecutivo
    result.sort((a, b) => {
      const numA = parseInt(a.consecutivo.split('-')[1]) || 0;
      const numB = parseInt(b.consecutivo.split('-')[1]) || 0;
      return sortOrder === 'asc' ? numA - numB : numB - numA;
    });

    return result;
  }, [tickets, tabActiva, busqueda, filtroTipo, filtroPrioridad, sortOrder]);

  const filteredIds = useMemo(() => filteredTickets.map(t => t.id), [filteredTickets]);

  // Helpers para renders estilizados de badge de tipo
  const renderTipoBadge = (tipo: Ticket['tipo']) => {
    switch (tipo) {
      case 'OVA': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'MLE': return 'bg-pink-50 text-pink-600 border-pink-100';
      case 'ABC': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'LG': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'MM': return 'bg-violet-50 text-violet-600 border-violet-100';
      case 'RED': return 'bg-cyan-50 text-cyan-600 border-cyan-100';
      default: return 'bg-red-50 text-red-600 border-red-100';
    }
  };

  // Helpers para renders estilizados de estado
  const renderEstadoBadge = (estado: Ticket['estado']) => {
    switch (estado) {
      case 'Nuevo': return 'text-blue-500 bg-blue-50 border-blue-100';
      case 'En producción': return 'text-[#7C3AED] bg-purple-50 border-purple-100';
      case 'QA': return 'text-amber-500 bg-amber-50 border-amber-100';
      case 'Entregado': return 'text-green-500 bg-green-50 border-green-100';
      case 'Vencido': return 'text-red-500 bg-red-50 border-red-100';
    }
  };

  // Render barras de prioridad
  const renderPrioridadBars = (prioridad: Ticket['prioridad']) => {
    let filled = 1;
    let colorClass = 'bg-gray-200';
    let textClass = 'text-flowdesk-textGray';

    if (prioridad === 'Media') {
      filled = 2;
      colorClass = 'bg-blue-500';
      textClass = 'text-blue-600 font-bold';
    } else if (prioridad === 'Alta') {
      filled = 3;
      colorClass = 'bg-amber-500';
      textClass = 'text-amber-600 font-bold';
    } else if (prioridad === 'Critica') {
      filled = 4;
      colorClass = 'bg-red-500';
      textClass = 'text-red-500 font-bold';
    } else {
      colorClass = 'bg-slate-400';
    }

    return (
      <div className="flex items-center gap-2">
        <div className="flex items-end gap-0.5 h-3.5 w-6 pt-0.5">
          {[1, 2, 3, 4].map(idx => (
            <div
              key={idx}
              className={`w-1 rounded-xs transition-all ${
                idx <= filled ? colorClass : 'bg-slate-200'
              }`}
              style={{ height: `${25 * idx}%` }}
            ></div>
          ))}
        </div>
        <span className={`text-[11px] font-semibold ${textClass}`}>{prioridad}</span>
      </div>
    );
  };

  // Manejar el submit del formulario de nuevo ticket
  const handleCrearTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = (tickets.length + 1).toString();
    const createdTicket: Ticket = {
      ...nuevoTicket,
      id: newId,
      consecutivo: `${nuevoTicket.tipo}-${nuevoTicket.consecutivo}`,
      freshdeskId: `#FD-${nuevoTicket.freshdeskId}`,
      asignadoFecha: `Asignado ${new Date().toISOString().split('T')[0]}`
    };

    setTickets([createdTicket, ...tickets]);
    setModalAbierto(false);
    // Limpiar formulario
    setNuevoTicket({
      consecutivo: '',
      freshdeskId: '',
      titulo: '',
      tipo: 'OVA',
      canal: 'Claro Educa',
      responsableNombre: 'Daniel Ortiz',
      responsableIniciales: 'DO',
      analistaNombre: 'María Rodríguez',
      estado: 'Nuevo',
      prioridad: 'Baja',
      progreso: 10,
      slaDias: '19d vencido'
    });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-[1600px] mx-auto select-none">
      
      {/* SECCIÓN CABECERA */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-flowdesk-textDark">Tickets</h1>
          <p className="text-sm text-flowdesk-textGray mt-0.5">Centraliza, asigna y automatiza el flujo de cada solicitud</p>
        </div>

        {/* Acciones superiores derechas */}
        <div className="flex items-center gap-3">
          <button className="bg-white border border-flowdesk-border text-flowdesk-textDark text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xs transition-all hover:bg-flowdesk-bg flex items-center gap-2 cursor-pointer">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Vista
          </button>
          
          <button 
            onClick={() => setModalAbierto(true)}
            className="bg-flowdesk-purple hover:bg-flowdesk-purple/90 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <span className="text-base font-bold leading-none">+</span> Nuevo ticket
          </button>
        </div>
      </div>

      {/* PESTAÑAS (TABS) */}
      <div className="border-b border-flowdesk-border/80 flex gap-6 text-sm font-semibold select-none overflow-x-auto scrollbar-none">
        {(Object.keys(conteos) as Array<keyof typeof conteos>).map((key) => {
          const activa = tabActiva === key;
          return (
            <button
              key={key}
              onClick={() => setTabActiva(key)}
              className={`pb-3.5 px-1 relative transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${activa ? 'text-flowdesk-textDark font-extrabold' : 'text-flowdesk-textGray hover:text-flowdesk-textDark'}`}
            >
              <span>{key}</span>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${activa ? 'bg-flowdesk-purple text-white' : 'bg-flowdesk-bg text-flowdesk-textLight border border-flowdesk-border'}`}>
                {conteos[key]}
              </span>
              {activa ? (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-flowdesk-purple rounded-full"></div>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* BARRA DE FILTROS */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-white border border-flowdesk-border p-4 rounded-2xl shadow-xs">
        
        {/* Buscador interno */}
        <div className="flex-1 max-w-lg relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-flowdesk-textGray">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Buscar por código, título, analista..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full bg-flowdesk-bg/50 border border-flowdesk-border rounded-xl pl-9 pr-4 py-2 text-xs text-flowdesk-textDark placeholder-flowdesk-textGray focus:outline-none focus:border-flowdesk-purple focus:ring-1 focus:ring-flowdesk-purple transition-all"
          />
        </div>

        {/* Dropdowns de Filtro */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Tipo dropdown */}
          <div className="flex items-center gap-1.5 bg-white border border-flowdesk-border px-3 py-2 rounded-xl text-xs font-semibold text-flowdesk-textDark hover:bg-flowdesk-bg/50 transition-all cursor-pointer">
            <span className="text-flowdesk-textGray">Tipo:</span>
            <select 
              value={filtroTipo} 
              onChange={(e) => setFiltroTipo(e.target.value)}
              className="bg-transparent font-bold focus:outline-none border-none pr-1 text-xs cursor-pointer"
            >
              <option value="Todos">Todos</option>
              <option value="OVA">OVA</option>
              <option value="MLE">MLE</option>
              <option value="ABC">ABC</option>
              <option value="LG">LG</option>
              <option value="MM">MM</option>
              <option value="RED">RED</option>
              <option value="PRG">PRG</option>
            </select>
          </div>

          {/* Canal */}
          <div className="flex items-center gap-1.5 bg-white border border-flowdesk-border px-3 py-2 rounded-xl text-xs font-semibold text-flowdesk-textDark hover:bg-flowdesk-bg/50 transition-all cursor-pointer">
            <span className="text-flowdesk-textGray">Canal:</span>
            <span className="font-bold">Todos</span>
            <svg className="w-3.5 h-3.5 text-flowdesk-textGray" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </div>

          {/* Responsable */}
          <div className="flex items-center gap-1.5 bg-white border border-flowdesk-border px-3 py-2 rounded-xl text-xs font-semibold text-flowdesk-textDark hover:bg-flowdesk-bg/50 transition-all cursor-pointer">
            <span className="text-flowdesk-textGray">Responsable:</span>
            <span className="font-bold">Todos</span>
            <svg className="w-3.5 h-3.5 text-flowdesk-textGray" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </div>

          {/* SLA */}
          <div className="flex items-center gap-1.5 bg-white border border-flowdesk-border px-3 py-2 rounded-xl text-xs font-semibold text-flowdesk-textDark hover:bg-flowdesk-bg/50 transition-all cursor-pointer">
            <span className="text-flowdesk-textGray">SLA:</span>
            <span className="font-bold">Todos</span>
            <svg className="w-3.5 h-3.5 text-flowdesk-textGray" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </div>

          {/* Prioridad dropdown */}
          <div className="flex items-center gap-1.5 bg-white border border-flowdesk-border px-3 py-2 rounded-xl text-xs font-semibold text-flowdesk-textDark hover:bg-flowdesk-bg/50 transition-all cursor-pointer">
            <span className="text-flowdesk-textGray">Prioridad:</span>
            <select 
              value={filtroPrioridad} 
              onChange={(e) => setFiltroPrioridad(e.target.value)}
              className="bg-transparent font-bold focus:outline-none border-none pr-1 text-xs cursor-pointer"
            >
              <option value="Todos">Todos</option>
              <option value="Baja">Baja</option>
              <option value="Media">Media</option>
              <option value="Alta">Alta</option>
              <option value="Critica">Critica</option>
            </select>
          </div>

          {/* Más Filtros */}
          <button className="bg-white border border-flowdesk-border px-3.5 py-2 rounded-xl text-xs font-semibold text-flowdesk-textDark hover:bg-flowdesk-bg transition-all flex items-center gap-2 cursor-pointer">
            <svg className="w-3.5 h-3.5 text-flowdesk-textGray" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Más filtros
          </button>

        </div>

      </div>

      {/* TABLA DE TICKETS */}
      <div className="bg-white border border-flowdesk-border rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse select-none">
            
            {/* Cabeceras de tabla */}
            <thead>
              <tr className="border-b border-flowdesk-border bg-flowdesk-bg/40">
                <th className="p-4 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={filteredIds.length > 0 && selectedTickets.length === filteredIds.length}
                    onChange={() => toggleSelectAll(filteredIds)}
                    className="rounded border-flowdesk-border text-[#7C3AED] focus:ring-[#7C3AED] h-4 w-4 cursor-pointer"
                  />
                </th>
                <th 
                  onClick={toggleSort}
                  className="p-4 text-[10px] font-bold uppercase tracking-wider text-flowdesk-textGray cursor-pointer hover:text-flowdesk-textDark transition-all select-none"
                >
                  <div className="flex items-center gap-1.5">
                    Código
                    <span className="text-[10px]">
                      {sortOrder === 'asc' ? '↓' : '↑'}
                    </span>
                  </div>
                </th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-flowdesk-textGray">Título</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-flowdesk-textGray">Tipo</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-flowdesk-textGray">Canal</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-flowdesk-textGray">Responsable</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-flowdesk-textGray">Estado</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-flowdesk-textGray">Prioridad</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-flowdesk-textGray">Progreso</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-flowdesk-textGray">SLA</th>
              </tr>
            </thead>

            {/* Filas de tabla */}
            <tbody className="divide-y divide-flowdesk-border/60 text-xs">
              {filteredTickets.map((ticket) => {
                const isSelected = selectedTickets.includes(ticket.id);
                return (
                  <tr 
                    key={ticket.id}
                    className={`hover:bg-flowdesk-bg/40 transition-colors group cursor-pointer ${
                      isSelected ? 'bg-flowdesk-purple/5' : ''
                    }`}
                  >
                    
                    {/* Checkbox */}
                    <td className="p-4 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelectTicket(ticket.id)}
                        onClick={(e) => e.stopPropagation()} // Evita activar el click de fila
                        className="rounded border-flowdesk-border text-[#7C3AED] focus:ring-[#7C3AED] h-4 w-4 cursor-pointer"
                      />
                    </td>

                    {/* Código y Freshdesk Id */}
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="font-extrabold text-[#7C3AED] text-xs font-mono">{ticket.consecutivo}</span>
                        <span className="text-[10px] text-flowdesk-textLight font-semibold font-mono mt-0.5">{ticket.freshdeskId}</span>
                      </div>
                    </td>

                    {/* Título y Fecha Asignado */}
                    <td className="p-4 font-semibold text-flowdesk-textDark max-w-xs sm:max-w-md truncate">
                      <div className="flex flex-col">
                        <span className="truncate group-hover:text-flowdesk-purple transition-all text-xs font-bold">{ticket.titulo}</span>
                        <span className="text-[10px] text-flowdesk-textLight font-medium mt-0.5">{ticket.asignadoFecha}</span>
                      </div>
                    </td>

                    {/* Badge Tipo */}
                    <td className="p-4">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-extrabold border font-mono ${renderTipoBadge(ticket.tipo)}`}>
                        {ticket.tipo}
                      </span>
                    </td>

                    {/* Canal */}
                    <td className="p-4 font-bold text-flowdesk-textGray">{ticket.canal}</td>

                    {/* Responsable (Avatar + Detalles) */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-flowdesk-purple/10 text-[#7C3AED] rounded-full flex items-center justify-center font-bold text-[10px]">
                          {ticket.responsableIniciales}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-extrabold text-flowdesk-textDark text-[11px] leading-tight">{ticket.responsableNombre}</span>
                          <span className="text-[9px] text-flowdesk-textLight font-semibold leading-tight mt-0.5">{ticket.analistaNombre}</span>
                        </div>
                      </div>
                    </td>

                    {/* Estado con punto */}
                    <td className="p-4">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold border whitespace-nowrap ${renderEstadoBadge(ticket.estado)}`}>
                        • {ticket.estado}
                      </span>
                    </td>

                    {/* Prioridad con barras verticales */}
                    <td className="p-4">
                      {renderPrioridadBars(ticket.prioridad)}
                    </td>

                    {/* Progreso */}
                    <td className="p-4">
                      <div className="flex flex-col gap-1 w-20">
                        <div className="w-full bg-slate-100 border border-flowdesk-border h-1.5 rounded-full overflow-hidden">
                          <div className="bg-[#7C3AED] h-full rounded-full" style={{ width: `${ticket.progreso}%` }}></div>
                        </div>
                        <span className="text-[10px] text-flowdesk-textGray font-bold font-mono">
                          {ticket.progreso}%
                        </span>
                      </div>
                    </td>

                    {/* SLA Badge */}
                    <td className="p-4">
                      <span className="bg-red-50 text-red-500 border border-red-100 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono shadow-3xs whitespace-nowrap">
                        {ticket.slaDias}
                      </span>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* PAGINACIÓN / CONTADOR */}
        <div className="p-4 bg-flowdesk-bg/20 border-t border-flowdesk-border flex items-center justify-between text-xs text-flowdesk-textGray font-semibold">
          <span>Mostrando {filteredTickets.length} de {tickets.length} solicitudes</span>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-white border border-flowdesk-border rounded-lg text-flowdesk-textLight cursor-not-allowed">Anterior</button>
            <button className="px-3 py-1.5 bg-white border border-flowdesk-border rounded-lg hover:bg-flowdesk-bg cursor-pointer text-flowdesk-textDark transition-all">Siguiente</button>
          </div>
        </div>
      </div>

      {/* MODAL CREAR TICKET (COMPARTIDO) */}
      {modalAbierto && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 animate-fade-in p-4">
          <div className="bg-white border border-flowdesk-border rounded-2xl w-full max-w-lg p-6 shadow-2xl animate-scale-in">
            <div className="flex justify-between items-center border-b border-flowdesk-border pb-4 mb-4">
              <h3 className="font-extrabold text-flowdesk-textDark text-lg">Crear Nuevo Ticket</h3>
              <button 
                onClick={() => setModalAbierto(false)}
                className="text-flowdesk-textLight hover:text-flowdesk-textDark text-xl font-bold cursor-pointer"
              >
                &times;
              </button>
            </div>
            
            <form onSubmit={handleCrearTicket} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-flowdesk-textGray uppercase tracking-wider mb-1">Título de la Solicitud</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Introducción a redes Claro"
                  value={nuevoTicket.titulo}
                  onChange={(e) => setNuevoTicket({...nuevoTicket, titulo: e.target.value})}
                  className="w-full bg-flowdesk-bg/50 border border-flowdesk-border rounded-xl px-3 py-2 text-xs text-flowdesk-textDark placeholder-flowdesk-textLight focus:outline-none focus:border-flowdesk-purple focus:ring-1 focus:ring-flowdesk-purple transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-flowdesk-textGray uppercase tracking-wider mb-1">Tipo de Malla</label>
                  <select
                    value={nuevoTicket.tipo}
                    onChange={(e) => setNuevoTicket({...nuevoTicket, tipo: e.target.value as Ticket['tipo']})}
                    className="w-full bg-flowdesk-bg/50 border border-flowdesk-border rounded-xl px-3 py-2 text-xs text-flowdesk-textDark focus:outline-none focus:border-flowdesk-purple focus:ring-1 focus:ring-flowdesk-purple transition-all cursor-pointer"
                  >
                    <option value="OVA">OVA</option>
                    <option value="MLE">MLE</option>
                    <option value="ABC">ABC</option>
                    <option value="LG">LG</option>
                    <option value="MM">MM</option>
                    <option value="RED">RED</option>
                    <option value="PRG">PRG</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-flowdesk-textGray uppercase tracking-wider mb-1">Código Consecutivo</label>
                  <input
                    type="number"
                    required
                    placeholder="Ej. 132"
                    value={nuevoTicket.consecutivo}
                    onChange={(e) => setNuevoTicket({...nuevoTicket, consecutivo: e.target.value})}
                    className="w-full bg-flowdesk-bg/50 border border-flowdesk-border rounded-xl px-3 py-2 text-xs text-flowdesk-textDark placeholder-flowdesk-textLight focus:outline-none focus:border-flowdesk-purple focus:ring-1 focus:ring-flowdesk-purple transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-flowdesk-textGray uppercase tracking-wider mb-1">ID Freshdesk</label>
                  <input
                    type="number"
                    required
                    placeholder="Ej. 48216"
                    value={nuevoTicket.freshdeskId}
                    onChange={(e) => setNuevoTicket({...nuevoTicket, freshdeskId: e.target.value})}
                    className="w-full bg-flowdesk-bg/50 border border-flowdesk-border rounded-xl px-3 py-2 text-xs text-flowdesk-textDark placeholder-flowdesk-textLight focus:outline-none focus:border-flowdesk-purple focus:ring-1 focus:ring-flowdesk-purple transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-flowdesk-textGray uppercase tracking-wider mb-1">Prioridad</label>
                  <select
                    value={nuevoTicket.prioridad}
                    onChange={(e) => setNuevoTicket({...nuevoTicket, prioridad: e.target.value as Ticket['prioridad']})}
                    className="w-full bg-flowdesk-bg/50 border border-flowdesk-border rounded-xl px-3 py-2 text-xs text-flowdesk-textDark focus:outline-none focus:border-flowdesk-purple focus:ring-1 focus:ring-flowdesk-purple transition-all cursor-pointer"
                  >
                    <option value="Baja">Baja</option>
                    <option value="Media">Media</option>
                    <option value="Alta">Alta</option>
                    <option value="Critica">Critica</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-flowdesk-textGray uppercase tracking-wider mb-1">Canal de Solicitud</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Claro Educa, Universidad EAN"
                  value={nuevoTicket.canal}
                  onChange={(e) => setNuevoTicket({...nuevoTicket, canal: e.target.value})}
                  className="w-full bg-flowdesk-bg/50 border border-flowdesk-border rounded-xl px-3 py-2 text-xs text-flowdesk-textDark placeholder-flowdesk-textLight focus:outline-none focus:border-flowdesk-purple focus:ring-1 focus:ring-flowdesk-purple transition-all"
                />
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-flowdesk-border">
                <button
                  type="button"
                  onClick={() => setModalAbierto(false)}
                  className="px-4 py-2 border border-flowdesk-border rounded-xl text-xs font-semibold text-flowdesk-textGray hover:bg-flowdesk-bg transition-all cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-flowdesk-purple hover:bg-flowdesk-purple/90 text-white rounded-xl text-xs font-semibold shadow-sm transition-all cursor-pointer"
                >
                  Crear Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}