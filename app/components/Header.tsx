'use client';

import React from 'react';

interface HeaderProps {
  onSearch?: (term: string) => void;
  onNewTicket?: () => void;
}

export default function Header({ onSearch, onNewTicket }: HeaderProps) {
  return (
    <header className="flex items-center justify-between bg-white border-b border-flowdesk-border px-8 py-4 h-20 select-none">
      
      {/* SECCIÓN IZQUIERDA: Barra de Búsqueda */}
      <div className="flex-1 max-w-xl relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-flowdesk-textGray">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Buscar tickets, contenidos, consecutivos..."
          onChange={(e) => onSearch?.(e.target.value)}
          className="w-full bg-flowdesk-bg/50 border border-flowdesk-border rounded-xl pl-10 pr-12 py-2.5 text-sm text-flowdesk-textDark placeholder-flowdesk-textGray focus:outline-none focus:border-flowdesk-purple focus:ring-1 focus:ring-flowdesk-purple transition-all"
        />
        <div className="absolute inset-y-0 right-3 flex items-center">
          <kbd className="bg-white border border-flowdesk-border px-1.5 py-0.5 rounded text-[10px] text-flowdesk-textLight font-mono">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* SECCIÓN DERECHA: Acciones y Perfil */}
      <div className="flex items-center gap-4">
        {/* Botón Nuevo Ticket */}
        <button
          onClick={onNewTicket}
          className="bg-flowdesk-purple hover:bg-flowdesk-purple/90 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-2 cursor-pointer"
        >
          <span className="text-base font-bold leading-none">+</span> Nuevo ticket
        </button>

        {/* Separador sutil */}
        <div className="w-px h-6 bg-flowdesk-border"></div>

        {/* Campana de Notificación */}
        <button className="relative p-2 text-flowdesk-textGray hover:text-flowdesk-textDark transition-all rounded-lg hover:bg-flowdesk-bg cursor-pointer">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          {/* Punto de alerta rojo */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>

        {/* Perfil del Usuario */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-flowdesk-purple text-white rounded-full flex items-center justify-center font-bold text-xs shadow-sm">
            DO
          </div>
        </div>
      </div>

    </header>
  );
}
