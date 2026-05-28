# Instrucciones de Estilo y Código para Flowdesk

## Tecnologías del Proyecto
- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Reglas de Diseño de Interfaz (UI/UX)
- Siempre que generes componentes visuales, adopta un enfoque ejecutivo, limpio y corporativo premium (Tema Claro).
- Prioriza el uso de tarjetas blancas puras (`bg-white`), bordes grises sutiles (`border-flowdesk-border`), esquinas muy redondeadas (`rounded-2xl` o `rounded-xl`) y sombras ligeras (`shadow-sm`).
- Usa la paleta de colores de nuestro `tailwind.config.ts`:
  - Fondo de la app: `bg-flowdesk-bg`
  - Menú lateral: `bg-flowdesk-sidebar`
  - Color de acento/botones principales: `bg-flowdesk-purple` o `text-flowdesk-purple`
  - Textos: `text-flowdesk-textDark` para títulos, `text-flowdesk-textGray` para secundarios.

## Estilo de Código
- Usa componentes funcionales de React con TypeScript (`const Component = () => {}` o `export default function...`).
- Añade la directiva `'use client';` solo en componentes que manejen estado (`useState`, `useEffect`) o eventos de click.
- Mantén el código escaneable, modular y limpio.