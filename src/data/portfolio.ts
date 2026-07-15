export interface Project {
  title: string;
  category: string;
  image: string;
  accent: string;
  format: 'square' | 'portrait' | 'wide';
}

export const projects: Project[] = [
  {
    title: 'Coca-Cola',
    category: 'Campaña & social media',
    image: '/portfolio/Coca Cola 1 (1080x1080).webp',
    accent: '#f04438',
    format: 'square',
  },
  {
    title: 'Frigorífico Neuland',
    category: 'Dirección visual & contenido',
    image: '/portfolio/Frigorifico Neuland 1 (1080x1350).webp',
    accent: '#f0642d',
    format: 'portrait',
  },
  {
    title: 'Fanta',
    category: 'Publicidad & diseño',
    image: '/portfolio/Fanta 1 Bocaditos (1080x1080).webp',
    accent: '#ff7a00',
    format: 'square',
  },
  {
    title: 'Blindesa',
    category: 'Identidad & comunicación',
    image: '/portfolio/Blindesa 4 (1080x1080).webp',
    accent: '#2458e6',
    format: 'square',
  },
  {
    title: 'Crush',
    category: 'Contenido de marca',
    image: '/portfolio/Crush 1 (1080x1080).webp',
    accent: '#ff5b20',
    format: 'square',
  },
  {
    title: 'Gracie Ibarra',
    category: 'Marca personal',
    image: '/portfolio/Gracie Ibarra 1 (1080x1080).webp',
    accent: '#e9b9a7',
    format: 'square',
  },
];
