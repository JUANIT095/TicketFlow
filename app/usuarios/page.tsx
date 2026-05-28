'use client';

import React from 'react';

export default function UsuariosPage() {
  return (
    <div className="bg-white border border-flowdesk-border rounded-2xl p-12 shadow-sm text-center max-w-2xl mx-auto mt-16 animate-fade-in select-none">
      <div className="text-4xl mb-4">👥</div>
      <h2 className="text-xl font-bold text-flowdesk-textDark">Administración de Usuarios</h2>
      <p className="text-sm text-flowdesk-textGray mt-2">
        Esta sección está en desarrollo. Aquí podrás configurar permisos, roles (administrador, productor, auditor) y asignar analistas a proyectos.
      </p>
      <div className="mt-8 flex justify-center">
        <span className="bg-flowdesk-purple/10 text-flowdesk-purple text-[10px] font-bold px-3 py-1.5 rounded-full border border-flowdesk-purple/20 uppercase tracking-wider">
          Próximamente
        </span>
      </div>
    </div>
  );
}
