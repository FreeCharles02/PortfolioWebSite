import type { ReactNode } from 'react'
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
      50: '#e0f2ff',
      100: '#bae6fd',
      200: '#7dd3fc',
      300: '#38bdf8',
      400: '#0ea5e9',
      500: '#06b6d4',
      600: '#0891b2',
      700: '#0e7490',
      800: '#155e75',
      900: '#164e63',
    },
    accent: {
      50: '#e0f2ff',
      100: '#bae6fd',
      200: '#7dd3fc',
      300: '#38bdf8',
      400: '#0ea5e9',
      500: '#06b6d4',
      600: '#0891b2',
      700: '#0e7490',
      800: '#155e75',
      900: '#164e63',
    },
    surface: {
      0: '#051224',
      50: '#0f172a',
      100: '#1e3a4c',
      200: '#1e40af',
      300: '#1e3a8a',
      400: '#1e293b',
      500: '#475569',
      600: '#64748b',
      700: '#94a3b8',
      800: '#cbd5e1',
      900: '#e2e8f0',
      950: '#f1f5f9',
    },
    blue: {
      50: '#e0f2ff',
      100: '#bae6fd',
      200: '#7dd3fc',
      300: '#38bdf8',
      400: '#0ea5e9',
      500: '#06b6d4',
      600: '#0891b2',
      700: '#0e7490',
      800: '#155e75',
      900: '#164e63',
    },
    gray: {
      0: '#051224',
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
        background: '#0ea5e9',
        borderColor: '#0ea5e9',
        hoverBackground: '#0891b2',
        activeBorderColor: '#0e7490',
        color: '#ffffff',
        padding: '0.75rem 1.5rem',
        borderRadius: '0.5rem',
        fontWeight: '600',
      },
      secondary: {
        background: '#1e40af',
        borderColor: '#3b82f6',
        hoverBackground: '#1e3a8a',
        color: '#bae6fd',
        padding: '0.75rem 1.5rem',
        borderRadius: '0.5rem',
        fontWeight: '600',
      },
    },
    card: {
      background: '#0f172a',
      borderColor: '#1e40af',
      padding: '1.5rem',
      borderRadius: '0.75rem',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
    },
    panel: {
      background: '#0f172a',
      borderColor: '#1e40af',
      padding: '1.5rem',
      borderRadius: '0.75rem',
    },
    tabs: {
      tablist: {
        borderColor: '#1e40af',
        backgroundColor: '#051224',
      },
      tab: {
        padding: '1rem',
        color: '#94a3b8',
        hoverBackground: 'transparent',
        background: 'transparent',
      },
      activeTab: {
        color: '#f1f5f9',
        background: 'transparent',
      },
      indicator: {
        background: '#0ea5e9',
      },
    },
    avatar: {
      background: '#1e40af',
      color: '#bae6fd',
    },
    divider: {
      borderColor: '#1e40af',
    },

    tag: {
      
    }
  },
}

// Add global styles via CSS-in-JS
const globalStyles = `
  /* Background */
  body {
    background-color: #051224;
    color: #bae6fd;
  }

  .background-effects {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    pointer-events: none;
  }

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

  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes fadeInScale {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  /* Hero and section styling */
  .hero-title {
    font-size: 2.5rem;
    font-weight: 700;
    background: linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-subtitle {
    font-size: 1.3rem;
    color: #38bdf8;
    font-weight: 500;
  }

  .section-title {
    font-size: 1.8rem;
    font-weight: 600;
    color: #bae6fd;
    padding-bottom: 0.5rem;
    border-bottom: 3px solid #0ea5e9;
    display: inline-block;
  }

  /* Card hover effects */
  .p-card {
    transition: all 0.3s ease;
    background-color: #0f172a;
    border-color: #1e40af;
    color: #bae6fd;
  }

  .p-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(14, 165, 233, 0.3);
    border-color: #0ea5e9;
  }

  /* Button hover effects */
  .p-button {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .p-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(14, 165, 233, 0.4);
  }

  /* Skill tags */
  .skill-tag {
    display: inline-block;
    padding: 0.5rem 1rem;
    background-color: #1e40af;
    color: #bae6fd;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 500;
    transition: all 0.2s ease;
    margin-right: 1 rem !important;
  }

  .skill-tag:hover {
    background-color: #0ea5e9;
    color: #051224;
    transform: scale(1.05);
    margin-right: 1 rem !important;
  }

  /* Interest items */
  .interest-item {
    display: flex;
    gap: 1rem;
    padding: 1.5rem;
    background-color: #0f172a;
    border-radius: 10px;
    border-left: 4px solid #0ea5e9;
    transition: all 0.3s ease;
    color: #bae6fd;
  }

  .interest-item:hover {
    background-color: #1e40af;
    transform: translateX(8px);
    box-shadow: 0 2px 8px rgba(14, 165, 233, 0.3);
  }

  .interest-item p {
    color: #bae6fd;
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
    animation: fadeInUp 0.5s ease-out;
  }

  .resume-controls {
    display: flex;
    gap: 1rem;
    animation: fadeInUp 0.6s ease-out 0.1s both;
  }

  .resume-button {
    padding: 0.5rem 1rem;
    border: 2px solid #1e40af;
    background-color: #1e40af;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    color: #bae6fd;
    font-weight: 500;
    animation: fadeInScale 0.6s ease-out 0.2s both;
  }

  .resume-button:hover {
    background-color: #0ea5e9;
    border-color: #0ea5e9;
    color: #051224;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(14, 165, 233, 0.4);
  }

  .resume-button.active {
    background-color: #0ea5e9;
    color: #ffffff !important;
    border-color: #0ea5e9;
    box-shadow: 0 4px 12px rgba(14, 165, 233, 0.4);
    transform: translateY(-2px);
  }

  .resume-viewer {
    box-shadow: 0 2px 8px rgba(14, 165, 233, 0.2);
    border-radius: 4px;
    overflow-x: hidden;
    overflow-y: auto;
    max-height: 800px;
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: #0f172a;
    padding: 1rem;
    gap: 1rem;
    border: 1px solid #1e40af;
    animation: fadeInUp 0.6s ease-out 0.3s both;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .resume-viewer:hover {
    box-shadow: 0 8px 24px rgba(14, 165, 233, 0.3);
    border-color: #0ea5e9;
  }

  .react-pdf__Document {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    width: 100%;
  }

  .react-pdf__Page {
    box-shadow: 0 2px 8px rgba(14, 165, 233, 0.2);
    background-color: white;
    border-radius: 4px;
    overflow: hidden;
    animation: fadeInScale 0.6s ease-out 0.4s both;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .react-pdf__Page:hover {
    box-shadow: 0 8px 24px rgba(14, 165, 233, 0.4);
    transform: translateY(-4px);
  }

  /* Tab styling */
  .p-tabs {
    background-color: transparent;
  }

  .p-tabs .p-tablist {
    background-color: #051224 !important;
    border-color: #1e40af !important;
  }

  .p-tabs .p-tab {
    color: #94a3b8 !important;
    background-color: transparent !important;
    padding: 1rem !important;
  }

  .p-tabs .p-tab:hover {
    background-color: transparent !important;
    color: #cbd5e1 !important;
  }

  .p-tabs .p-tab[aria-selected="true"] {
    color: #f1f5f9 !important;
    background-color: transparent !important;
  }

  .p-tabs .p-tabs-panels {
    background-color: transparent !important;
  }

  .p-tabs .p-tabs-nav {
    background-color: #051224 !important;
  }

  .p-tabpanels {
    background-color: transparent !important;
  }

  .p-tabpanel {
    background-color: transparent !important;
  }

  /* Sidebar styling */
  .sidebar-wrapper {
    padding: 1rem;
    height: 100%;
  }

  .sidebar-card {
    background-color: #0f172a !important;
    border-color: #1e40af !important;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .sidebar-header {
    text-align: center;
    padding: 2rem 1rem !important;
    background-color: #0f172a !important;
    border-bottom: 2px solid #1e40af !important;
  }

  .profile-photo {
    width: 200px !important;
    height: 200px !important;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid #0ea5e9;
    transition: transform 0.3s ease;
  }

  .profile-photo:hover {
    transform: scale(1.05);
    box-shadow: 0 0 20px rgba(14, 165, 233, 0.4);
  }

  .responsive-profile-photo {
    max-width: 240px;
    max-height: 240px;
  }

  .sidebar-body {
    background-color: #0f172a !important;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .sidebar-title {
    color: #bae6fd !important;
    font-size: 1.5rem !important;
    font-weight: 700 !important;
    text-align: center;
    margin-bottom: 1rem !important;
  }

  .sidebar-content {
    color: #cbd5e1 !important;
  }

  .section-label {
    color: #38bdf8;
    font-weight: 600;
    margin-top: 1.5rem;
    margin-bottom: 0.5rem;
  }

  .intro-text {
    color: #cbd5e1;
    line-height: 1.6;
    margin: 0.5rem 0;
  }

  /* Main content area */
  .col-lg-8 .p-card {
    background-color: #0f172a !important;
    border-color: #1e40af !important;
    color: #bae6fd;
  }

  .col-lg-8 .p-card-body {
    background-color: #0f172a !important;
  }

  .col-lg-8 .p-card-header {
    background-color: #0f172a !important;
  }

  .col-lg-8 .p-card-title {
    color: #bae6fd !important;
  }

  .col-lg-8 .p-card-content,
  .col-lg-8 .p-card-content p {
    color: #cbd5e1 !important;
  }

  /* Responsive Tab List */
  .responsive-tablist {
    display: flex !important;
    flex-wrap: nowrap;
  }

  .responsive-tablist .p-tab {
    flex-shrink: 0;
  }

  /* Section backgrounds */
  .skills-grid .skill-card {
    background-color: #0f172a !important;
    border-color: #1e40af !important;

  }

  .skill-category {
    color: #38bdf8 !important;
  }

  .skill-tag {
    display: inline-block;
    padding: 0.4rem 0.8rem;
    background-color: #1e40af;
    color: #bae6fd;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 500;
    border: 1px solid #0ea5e9;
    margin: 0.3rem;
    transition: all 0.3s ease;
  }

  .skill-tag:hover {
    background-color: #0ea5e9;
    color: #051224;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(14, 165, 233, 0.4);
  }

  /* Bootstrap overrides */
  .row,
  .d-flex {
    background-color: transparent;
  }

  /* Text colors */
  .p-card-title {
    color: #bae6fd;
  }

  .p-card-content {
    color: #cbd5e1;
  }

  .about-me-container {
    color: #bae6fd;
  }

  .intro-text {
    color: #cbd5e1;
  }

  /* Skills Graph Container */
  .skills-graph-container {
    color: #bae6fd;
    animation: fadeInUp 0.5s ease-out;
  }

  .skills-graph-hero {
    padding: 2rem 1rem;
    text-align: center;
  }

  .skills-graph-card {
    background-color: #0f172a !important;
    border-color: #1e40af !important;
    margin: 1rem;
    animation: fadeInScale 0.6s ease-out 0.2s both;
  }

  .skills-chart {
    animation: fadeInScale 0.6s ease-out 0.3s both;
  }

  .skills-graph-card {
    min-height: 400px;
  }

  .skills-charts-wrapper {
    display: flex;
    flex-direction: row;
    gap: 1rem;
    padding: 1rem;
  }

  .skills-charts-wrapper .skills-graph-card {
    flex: 1;
    margin: 0 !important;
    min-height: 450px;
  }

  .chart-title {
    color: #38bdf8 !important;
    font-size: 1.1rem;
    font-weight: 600;
    margin: 0;
    padding: 0.5rem 0;
  }

  .chart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem !important;
  }

  .fullscreen-btn {
    background: none;
    border: none;
    color: #0ea5e9;
    font-size: 1rem;
    cursor: pointer;
    padding: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    border-radius: 0.5rem;
  }

  .fullscreen-btn:hover {
    color: #38bdf8;
    background-color: rgba(14, 165, 233, 0.1);
    transform: scale(1.1);
  }

  /* Fullscreen Modal */
  .chart-fullscreen-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(5, 18, 36, 0.95);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    padding: 1rem;
  }

  .chart-fullscreen-modal {
    background-color: #0f172a;
    border: 2px solid #1e40af;
    border-radius: 1rem;
    padding: 2rem;
    max-width: 90vw;
    max-height: 90vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    position: relative;
    animation: slideUp 0.3s ease;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .close-fullscreen-btn {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: none;
    border: none;
    color: #0ea5e9;
    font-size: 1.5rem;
    cursor: pointer;
    padding: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    z-index: 10000;
  }

  .close-fullscreen-btn:hover {
    color: #ef4444;
    transform: scale(1.2);
  }

  .fullscreen-chart-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 500px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  .fullscreen-chart-title {
    color: #bae6fd;
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 2rem;
    text-align: center;
  }

  .skills-info-section {
    padding: 2rem 1rem;
    animation: fadeInUp 0.6s ease-out 0.4s both;
  }

  .skills-info-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-top: 2rem;
  }

  .skill-info-item {
    padding: 1.5rem;
    background-color: #0f172a;
    border: 2px solid #1e40af;
    border-radius: 10px;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    animation: fadeInUp 0.6s ease-out 0.5s both;
  }

  .skill-info-item:hover {
    border-color: #0ea5e9;
    box-shadow: 0 8px 24px rgba(14, 165, 233, 0.3);
    transform: translateY(-4px);
  }

  .skill-info-title {
    color: #38bdf8;
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }

  .skill-info-text {
    color: #cbd5e1;
    line-height: 1.6;
    font-size: 0.95rem;
  }

  /* Project Card Styles */
  .project-card-wrapper {
    max-width: 320px;
    width: 100%;
    margin: 0 auto;
  }

  .project-card-image {
    height: 220px;
    width: 100%;
  }

  /* The drone flies in the upper part of this portrait clip */
  .project-card-image.drone-video {
    object-position: center 20%;
  }

  @media (max-width: 768px) {
    .project-card-image.drone-video {
      height: 260px !important;
    }
  }

  .project-card-description {
    height: 160px;
    overflow-y: auto;
  }

  /* Doubled class outranks PrimeReact's own .p-tag styles */
  .project-tag.project-tag {
    padding: 0.25rem 0.7rem;
    background: #7dd3fc;
    color: #051224;
    border: 1px solid #bae6fd;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    box-shadow: 0 0 8px rgba(56, 189, 248, 0.35);
  }

  /* Sidebar Sections */
  .sidebar-section {
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid #1e40af;
  }

  .sidebar-section-title {
    font-size: 0.9rem;
    font-weight: 700;
    color: #38bdf8;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.75rem;
  }

  /* Skills Section */
  .skills-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .skill-badge {
    display: inline-block;
    padding: 0.4rem 0.8rem;
    background-color: #1e40af;
    color: #bae6fd;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 500;
    border: 1px solid #0ea5e9;
    transition: all 0.3s ease;
  }

  .skill-badge:hover {
    background-color: #0ea5e9;
    color: #051224;
    transform: scale(1.1);
    box-shadow: 0 4px 12px rgba(14, 165, 233, 0.4);
  }

  /* Availability Section */
  .availability-badge {
    background-color: #0ea5e9 !important;
    color: #051224 !important;
  }

  .status-text {
    color: #cbd5e1;
    font-size: 0.85rem;
    margin-top: 0.75rem;
    margin-bottom: 0;
  }

  /* Contact Links Section */
  .contact-links {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .contact-link {
    display: flex;
    align-items: center;
    padding: 0.75rem 1rem;
    background-color: #0ea5e9;
    color: #051224;
    text-decoration: none;
    border-radius: 0.5rem;
    font-weight: 600;
    font-size: 0.9rem;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border: 2px solid #0ea5e9;
  }

  .contact-link i {
    margin-right: 0.5rem;
  }

  .contact-link:hover {
    background-color: #0891b2;
    border-color: #0891b2;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(14, 165, 233, 0.4);
  }

  .contact-link:active {
    transform: translateY(0);
  }

  /* Icon-only Contact Section */
  .contact-icons {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #1e40af;
  }

  .contact-icon-link {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50px;
    height: 50px;
    background-color: #1e40af;
    color: #0ea5e9;
    border-radius: 50%;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border: 2px solid #0ea5e9;
    font-size: 1.5rem;
  }

  .contact-icon-link:hover {
    background-color: #0ea5e9;
    color: #051224;
    transform: translateY(-8px);
    box-shadow: 0 8px 20px rgba(14, 165, 233, 0.5);
  }

  /* Resume Download Section */
  .resume-buttons {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .resume-button {
    width: 100% !important;
    background-color: #0ea5e9 !important;
    border-color: #0ea5e9 !important;
    color: #051224 !important;
    font-weight: 600 !important;
    padding: 0.75rem 1rem !important;
    border-radius: 0.5rem !important;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
  }

  .resume-button:hover {
    background-color: #0891b2 !important;
    border-color: #0891b2 !important;
    transform: translateY(-2px) !important;
    box-shadow: 0 4px 12px rgba(14, 165, 233, 0.4) !important;
  }

  .resume-button:active {
    transform: translateY(0) !important;
    color: white !important;
  }

  .resume-button i {
    margin-right: 0.5rem;
  }

  .download-icon-btn {
    background: none;
    border: none;
    color: #0ea5e9;
    font-size: 1.5rem;
    cursor: pointer;
    padding: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border-radius: 0.5rem;
  }

  .download-icon-btn:hover {
    color: #38bdf8;
    transform: scale(1.1);
    background-color: rgba(14, 165, 233, 0.1);
  }

  .download-icon-btn:active {
    transform: scale(0.95);
  }

  /* Contact Section */
  .contact-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: #cbd5e1;
    margin: 0.5rem 0;
  }

  .contact-item a {
    color: #bae6fd;
    text-decoration: none;
    transition: all 0.3s ease;
    font-weight: 500;
  }

  .contact-item a:hover {
    color: #0ea5e9;
    text-decoration: underline;
  }

  .contact-item svg {
    color: #0ea5e9;
    font-size: 1.1rem;
  }

  /* Remove divider from Contact section */
  .sidebar-section:has(.contact-item) {
    border-top: none;
    margin-top: 1rem;
    padding-top: 0;
  }

  /* CTA Links - Match button styling */
  .cta-link {
    display: inline-flex;
    align-items: center;
    padding: 0.75rem 1.5rem;
    background-color: #0ea5e9;
    color: #051224;
    text-decoration: none;
    border-radius: 0.5rem;
    font-weight: 600;
    font-size: 0.95rem;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border: 2px solid #0ea5e9;
  }

  .cta-link:hover {
    background-color: #0891b2;
    border-color: #0891b2;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(14, 165, 233, 0.4);
  }

  .cta-link:active {
    transform: translateY(0);
  }

  .cta-link i {
    margin-right: 0.5rem;
  }

  /* Resume Viewer Section */
  .resume-container {
    padding: 2rem 1rem;
  }

  .resume-hero {
    text-align: center;
    margin-bottom: 2rem;
  }

  .resume-controls {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .resume-viewer {
    max-height: 800px;
    overflow-y: auto;
    border: 2px solid #1e40af;
    border-radius: 0.5rem;
    padding: 1rem;
    background-color: #051224;
  }

  /* Work History Timeline */
  .p-timeline {
    background-color: transparent;
  }

  .p-timeline-event {
    color: #f1f5f9;
  }

  .p-timeline-event-opposite {
    animation: slideInLeft 0.6s ease-out;
  }

  .p-timeline-event:nth-child(even) .p-timeline-event-opposite {
    animation: slideInRight 0.6s ease-out;
  }

  .p-timeline-event-opposite div {
    animation: fadeInScale 0.6s ease-out;
  }

  .p-timeline-event-content {
    color: #f1f5f9;
    animation: fadeInUp 0.6s ease-out 0.2s both;
  }

  .p-timeline-event-content > div {
    background-color: #051224;
  }

  .p-timeline-event {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .p-timeline-event:hover {
    transform: translateY(-8px);
  }

  .p-timeline-event:hover .p-card {
    box-shadow: 0 12px 32px rgba(14, 165, 233, 0.4) !important;
    border-color: #0ea5e9 !important;
  }

  .p-timeline-event .p-card {
    background-color: #0f172a !important;
    border-color: #1e40af !important;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
    box-shadow: 0 0 0 1px #1e40af inset !important;
  }

  .p-timeline-event:hover .p-card {
    box-shadow: 0 12px 32px rgba(14, 165, 233, 0.4), 0 0 20px rgba(14, 165, 233, 0.6) !important;
    border-color: #0ea5e9 !important;
  }

  .p-timeline-event .p-card:hover {
    box-shadow: 0 12px 32px rgba(14, 165, 233, 0.4), 0 0 20px rgba(14, 165, 233, 0.6) !important;
    border-color: #0ea5e9 !important;
  }

  .p-timeline-event-content .p-card-title {
    color: #f1f5f9 !important;
    font-weight: 700;
  }

  .p-timeline-event-content .p-card-subtitle {
    color: #38bdf8 !important;
  }

  .p-timeline-event-content .p-card-content {
    color: #e2e8f0 !important;
  }

  .p-timeline-event-content .p-card-content p {
    color: #e2e8f0 !important;
  }

  /* Avatar in timeline */
  .p-avatar {
    background-color: #1e40af !important;
  }

  .p-avatar-text {
    color: #bae6fd !important;
  }

  /* ===== MOBILE RESPONSIVENESS ===== */

  /* Large tablets and small desktops (1024px and below) */
  @media (max-width: 1024px) {
    .hero-title {
      font-size: 2rem;
    }

    .hero-subtitle {
      font-size: 1.15rem;
    }

    .section-title {
      font-size: 1.5rem;
    }

    .sidebar-title {
      font-size: 1.25rem;
    }

    .sidebar-header {
      padding: 1.5rem 1rem !important;
    }

    .sidebar-section {
      margin-top: 1rem !important;
      padding-top: 1rem !important;
    }

    .skills-info-grid {
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)) !important;
      gap: 1rem !important;
    }

    .contact-icons {
      gap: 0.75rem !important;
    }

    .contact-icon-link {
      width: 44px !important;
      height: 44px !important;
      font-size: 1.25rem !important;
    }

    .p-tabs .p-tablist {
      padding: 0.5rem !important;
    }

    .p-tab {
      padding: 0.5rem 1rem !important;
    }

    .project-card-wrapper {
      max-width: 208px !important;
    }

    .project-card-image {
      height: 160px !important;
    }
  }

  /* Tablets (768px and below) */
  @media (max-width: 768px) {
    .hero-title {
      font-size: 1.75rem;
    }

    .hero-subtitle {
      font-size: 1rem;
    }

    .section-title {
      font-size: 1.25rem;
    }

    .sidebar-title {
      font-size: 1.1rem;
    }

    .sidebar-header {
      padding: 1rem 0.75rem !important;
    }

    .sidebar-section {
      margin-top: 0.75rem !important;
      padding-top: 0.75rem !important;
    }

    .sidebar-section-title {
      font-size: 0.85rem !important;
    }

    .skills-info-grid {
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)) !important;
      gap: 0.75rem !important;
    }

    .skills-charts-wrapper {
      flex-direction: column !important;
      gap: 0.5rem !important;
      padding: 0.5rem !important;
    }

    .skills-graph-card {
      min-height: 500px !important;
    }

    .skill-badge {
      padding: 0.3rem 0.6rem !important;
      font-size: 0.75rem !important;
    }

    .contact-icons {
      gap: 0.5rem !important;
    }

    .contact-icon-link {
      width: 44px !important;
      height: 44px !important;
      font-size: 1rem !important;
    }

    .interests-container {
      gap: 0.75rem !important;
      padding: 1rem !important;
    }

    .interest-item {
      padding: 0.75rem !important;
    }

    .p-tabs .p-tablist {
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch;
      padding: 0.5rem !important;
    }

    .p-tabs .p-tab {
      min-width: fit-content;
      scroll-snap-align: start;
      padding: 0.5rem 0.75rem !important;
      font-size: 0.9rem !important;
    }

    .project-cards-container {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }

    .project-card-wrapper {
      max-width: 100% !important;
      width: 100% !important;
    }

    .project-card-image {
      height: 150px !important;
    }

    .resume-container {
      max-height: 1000px !important;
    }

    .p-datatable .p-datatable-thead > tr > th {
      padding: 0.5rem !important;
      font-size: 0.85rem !important;
    }

    .p-datatable .p-datatable-tbody > tr > td {
      padding: 0.5rem !important;
      font-size: 0.85rem !important;
    }

    .timeline-event-title {
      font-size: 0.95rem !important;
    }

    .timeline-event-description {
      font-size: 0.85rem !important;
    }
  }

  /* Small phones (480px and below) */
  @media (max-width: 480px) {
    .hero-title {
      font-size: 1.5rem;
    }

    .hero-subtitle {
      font-size: 0.9rem;
    }

    .section-title {
      font-size: 1.1rem;
    }

    .sidebar-title {
      font-size: 1rem;
    }

    .sidebar-header {
      padding: 0.75rem 0.5rem !important;
    }

    .sidebar-section {
      display: none;
    }

    .sidebar-section.active {
      display: block;
    }

    .sidebar-section-title {
      font-size: 0.75rem !important;
    }

    .skill-badge {
      padding: 0.25rem 0.5rem !important;
      font-size: 0.65rem !important;
    }

    .skills-info-grid {
      grid-template-columns: 1fr !important;
      gap: 0.5rem !important;
    }

    .skills-graph-card {
      min-height: 480px !important;
      margin: 0.5rem !important;
      padding: 0.5rem !important;
    }

    .contact-icons {
      gap: 0.25rem !important;
    }

    .contact-icon-link {
      width: 40px !important;
      height: 40px !important;
      font-size: 0.9rem !important;
    }

    .interests-container {
      gap: 0.5rem !important;
      padding: 0.75rem !important;
    }

    .interest-item {
      padding: 0.5rem !important;
      font-size: 0.85rem !important;
    }

    .p-tabs .p-tablist {
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch;
      padding: 0.25rem !important;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.5rem;
    }

    .p-tabs .p-tab {
      min-width: fit-content;
      padding: 0.5rem !important;
      font-size: 0.75rem !important;
      min-height: 44px;
    }

    .p-tab-header {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .project-cards-container {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .project-card-wrapper {
      max-width: 100% !important;
      width: 100% !important;
    }

    .project-card-image {
      height: 120px !important;
    }

    .project-card-description {
      max-height: 100px !important;
      font-size: 0.8rem !important;
    }

    .resume-container {
      max-height: 800px !important;
      max-width: 100% !important;
    }

    .p-datatable .p-datatable-thead > tr > th {
      padding: 0.25rem !important;
      font-size: 0.75rem !important;
    }

    .p-datatable .p-datatable-tbody > tr > td {
      padding: 0.25rem !important;
      font-size: 0.75rem !important;
    }

    .timeline-event-title {
      font-size: 0.85rem !important;
    }

    .timeline-event-description {
      font-size: 0.75rem !important;
    }

    .aboutme-container {
      padding: 0.5rem !important;
    }

    body, p {
      font-size: 0.9rem;
    }

    .p-button {
      padding: 0.5rem 1rem !important;
      font-size: 0.85rem !important;
    }

    .p-card {
      margin: 0.5rem !important;
      padding: 1rem !important;
    }

    .p-card-body {
      padding: 0.75rem !important;
    }

    .p-card-title {
      font-size: 1rem !important;
    }

    .p-card-subtitle {
      font-size: 0.8rem !important;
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

export default function BlueBlackTheme({ children }: { children: ReactNode }) {
  return (
    <PrimeReactProvider {...primereact}>
      {children}
    </PrimeReactProvider>
  )
}
