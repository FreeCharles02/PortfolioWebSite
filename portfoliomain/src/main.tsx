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
        background: '#3b82f6',
        borderColor: '#3b82f6',
        hoverBackground: '#1e40af',
        activeBorderColor: '#1e3a8a',
        color: '#ffffff',
        padding: '0.75rem 1.5rem',
        borderRadius: '0.5rem',
        fontWeight: '600',
      },
      secondary: {
        background: '#eff6ff',
        borderColor: '#bfdbfe',
        hoverBackground: '#e0f2ff',
        color: '#1e40af',
        padding: '0.75rem 1.5rem',
        borderRadius: '0.5rem',
        fontWeight: '600',
      },
    },
    card: {
      background: '{surface.100}',
      borderColor: '{surface.300}',
      padding: '1.5rem',
      borderRadius: '0.75rem',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    },
    panel: {
      background: '{surface.100}',
      borderColor: '{surface.300}',
      padding: '1.5rem',
      borderRadius: '0.75rem',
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
    avatar: {
      background: '#eff6ff',
      color: '#3b82f6',
    },
    divider: {
      borderColor: '#bfdbfe',
    },
  },
}

// Add global styles via CSS-in-JS
const globalStyles = `
  /* Utility classes and global animations */
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Hero and section styling */
  .hero-title {
    font-size: 2.5rem;
    font-weight: 700;
    background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-subtitle {
    font-size: 1.3rem;
    color: #1e40af;
    font-weight: 500;
  }

  .section-title {
    font-size: 1.8rem;
    font-weight: 600;
    color: #333;
    padding-bottom: 0.5rem;
    border-bottom: 3px solid #3b82f6;
    display: inline-block;
  }

  /* Card hover effects */
  .p-card {
    transition: all 0.3s ease;
  }

  .p-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(30, 64, 175, 0.15);
  }

  /* Button hover effects */
  .p-button {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .p-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(30, 64, 175, 0.3);
  }

  /* Skill tags */
  .skill-tag {
    display: inline-block;
    padding: 0.5rem 1rem;
    background-color: #f0f0f0;
    color: #333;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 500;
    transition: all 0.2s ease;
  }

  .skill-tag:hover {
    background-color: #3b82f6;
    color: white;
    transform: scale(1.05);
  }

  /* Interest items */
  .interest-item {
    display: flex;
    gap: 1rem;
    padding: 1.5rem;
    background-color: #f9f9f9;
    border-radius: 10px;
    border-left: 4px solid #3b82f6;
    transition: all 0.3s ease;
  }

  .interest-item:hover {
    background-color: #eff6ff;
    transform: translateX(8px);
    box-shadow: 0 2px 8px rgba(30, 64, 175, 0.15);
  }

  /* Project cards animation */
  .row.d-flex .p-card {
    animation: fadeInUp 0.5s ease-out;
  }

  /* Resume styling */
  .resume-container {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .resume-controls {
    display: flex;
    gap: 1rem;
  }

  .resume-button {
    padding: 0.5rem 1rem;
    border: 2px solid #bfdbfe;
    background-color: #f0f8ff;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
    transition: all 0.3s ease;
    color: #1e40af;
    font-weight: 500;
  }

  .resume-button:hover {
    background-color: #e0f2ff;
    border-color: #60a5fa;
  }

  .resume-button.active {
    background-color: #3b82f6;
    color: white;
    border-color: #3b82f6;
  }

  .resume-viewer {
    box-shadow: 0 2px 8px rgba(30, 64, 175, 0.1);
    border-radius: 4px;
    overflow-x: hidden;
    overflow-y: auto;
    max-height: 800px;
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: #f0f8ff;
    padding: 1rem;
    gap: 1rem;
  }

  .react-pdf__Document {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    width: 100%;
  }

  .react-pdf__Page {
    box-shadow: 0 2px 8px rgba(30, 64, 175, 0.15);
    background-color: white;
    border-radius: 4px;
    overflow: hidden;
  }

  /* Dark mode */
  @media (prefers-color-scheme: dark) {
    .hero-title {
      color: #60a5fa;
    }

    .hero-subtitle {
      color: #60a5fa;
    }

    .section-title {
      color: #60a5fa;
      border-bottom-color: #60a5fa;
    }

    .skill-tag {
      background-color: #1e3a8a;
      color: #93c5fd;
    }

    .skill-tag:hover {
      background-color: #3b82f6;
    }

    .interest-item {
      background-color: #1e3a8a;
      border-left-color: #60a5fa;
      color: #d0d0d0;
    }

    .interest-item:hover {
      background-color: #1e40af;
    }

    .p-card {
      border-color: #333;
      background-color: #1e1e1e;
    }

    .p-card:hover {
      border-color: #3b82f6;
    }

    .resume-button {
      border-color: #1e3a8a;
      background-color: #1e3a8a;
      color: #93c5fd;
    }

    .resume-button:hover {
      background-color: #1e40af;
      border-color: #60a5fa;
    }

    .resume-button.active {
      background-color: #3b82f6;
      color: white;
      border-color: #3b82f6;
    }

    .resume-viewer {
      background-color: #111827;
      box-shadow: 0 2px 8px rgba(30, 64, 175, 0.2);
    }

    .react-pdf__Page {
      background-color: #1e1e1e;
    }
  }
`

// Inject global styles
const styleSheet = document.createElement('style')
styleSheet.textContent = globalStyles
document.head.appendChild(styleSheet)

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
