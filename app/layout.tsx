import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import './styles/globals.css';

export const metadata = {
  title: 'TicketFlow - Sistema Operativo de Producción Claro',
  description: 'Plataforma inteligente para la gestión de mallas de contenidos académicos y automatización de SLAs.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-flowdesk-bg text-flowdesk-textDark flex h-screen overflow-hidden antialiased">
        
        {/* COLUMNA IZQUIERDA: Menú lateral fijo de navegación global */}
        <Sidebar />

        {/* COLUMNA DERECHA: Zona superior fija (Header) y zona inferior dinámica (children) */}
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          
          {/* Header Global */}
          <Header />

          {/* Área de Contenido de la Página */}
          <main className="flex-1 p-8 overflow-y-auto">
            {children}
          </main>

        </div>

      </body>
    </html>
  );
}