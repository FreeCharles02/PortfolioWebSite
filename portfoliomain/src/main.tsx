import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.min.css"
import './index.css'
import App from './App.tsx'
import { PrimeReactProvider } from '@primereact/ui/config';
import Aura from '@primeuix/themes/aura';

const blueBlackTheme = {
  preset: Aura,
  options: {
    prefix: 'p',
    darkModeSelector: 'dark',
    cssLayer: false,
  },
  semantic: {
    primary: {
      50: '#e3f2fd',
      100: '#bbdefb',
      200: '#90caf9',
      300: '#64b5f6',
      400: '#42a5f5',
      500: '#2196f3',
      600: '#1e88e5',
      700: '#1976d2',
      800: '#1565c0',
      900: '#0d47a1',
    },
    accent: {
      50: '#e3f2fd',
      100: '#bbdefb',
      200: '#90caf9',
      300: '#64b5f6',
      400: '#42a5f5',
      500: '#2196f3',
      600: '#1e88e5',
      700: '#1976d2',
      800: '#1565c0',
      900: '#0d47a1',
    },
    surface: {
      0: '#000000',
      50: '#0a0e27',
      100: '#111633',
      200: '#1a1f3a',
      300: '#252d47',
      400: '#303850',
      500: '#3a4559',
      600: '#4a5568',
      700: '#5a6578',
      800: '#6b7689',
      900: '#a0aec0',
      950: '#f1f5f9',
    },
    blue: {
      50: '#e3f2fd',
      100: '#bbdefb',
      200: '#90caf9',
      300: '#64b5f6',
      400: '#42a5f5',
      500: '#2196f3',
      600: '#1e88e5',
      700: '#1976d2',
      800: '#1565c0',
      900: '#0d47a1',
    },
    gray: {
      0: '#000000',
      50: '#0f172a',
      100: '#1e293b',
      200: '#334155',
      300: '#475569',
      400: '#64748b',
      500: '#78716c',
      600: '#94a3b8',
      700: '#cbd5e1',
      800: '#e2e8f0',
      900: '#f1f5f9',
      950: '#f8fafc',
    },
  },
  components: {
    button: {
      primary: {
        background: '{primary.600}',
        borderColor: '{primary.600}',
        hoverBackground: '{primary.700}',
        activeBorderColor: '{primary.800}',
        color: '#ffffff',
      },
    },
    card: {
      background: '{surface.100}',
      borderColor: '{surface.300}',
    },
    panel: {
      background: '{surface.100}',
      borderColor: '{surface.300}',
    },
    tabs: {
      tablist: {
        borderColor: '{surface.200}',
      },
      tab: {
        padding: '1rem',
        color: '#94a3b8',
        hoverBackground: '#e3f2fd',
      },
      activeTab: {
        color: '#1e88e5',
        background: '#e3f2fd',
      },
      indicator: {
        background: '#1e88e5',
      },
    },
  },
}

const primereact = {
  theme: blueBlackTheme,
  locale: import.meta.env.VITE_LOCALE,
  license: import.meta.env.VITE_PRIME
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PrimeReactProvider {...primereact}>
    <App />
    </PrimeReactProvider>
  </StrictMode>,
)
