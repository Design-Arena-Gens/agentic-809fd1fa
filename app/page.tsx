'use client';

import { useState } from 'react';
import styles from './page.module.css';
import Scanner from './components/Scanner';
import Dashboard from './components/Dashboard';
import ScriptGenerator from './components/ScriptGenerator';
import PolicyGenerator from './components/PolicyGenerator';

export default function Home() {
  const [activeTab, setActiveTab] = useState('scanner');
  const [scanResults, setScanResults] = useState<any>(null);

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>✓</span>
          <h1>ComplyMe</h1>
        </div>
        <p className={styles.tagline}>Global Compliance Made Simple</p>
      </header>

      <nav className={styles.nav}>
        <button
          className={`${styles.navButton} ${activeTab === 'scanner' ? styles.active : ''}`}
          onClick={() => setActiveTab('scanner')}
        >
          Website Scanner
        </button>
        <button
          className={`${styles.navButton} ${activeTab === 'script' ? styles.active : ''}`}
          onClick={() => setActiveTab('script')}
        >
          Script Generator
        </button>
        <button
          className={`${styles.navButton} ${activeTab === 'policy' ? styles.active : ''}`}
          onClick={() => setActiveTab('policy')}
        >
          Policy Generator
        </button>
        <button
          className={`${styles.navButton} ${activeTab === 'dashboard' ? styles.active : ''}`}
          onClick={() => setActiveTab('dashboard')}
          disabled={!scanResults}
        >
          Dashboard
        </button>
      </nav>

      <div className={styles.content}>
        {activeTab === 'scanner' && (
          <Scanner onScanComplete={(results) => {
            setScanResults(results);
            setActiveTab('dashboard');
          }} />
        )}
        {activeTab === 'script' && <ScriptGenerator />}
        {activeTab === 'policy' && <PolicyGenerator />}
        {activeTab === 'dashboard' && scanResults && (
          <Dashboard results={scanResults} />
        )}
      </div>

      <footer className={styles.footer}>
        <p>© 2025 ComplyMe. Helping you stay compliant worldwide.</p>
      </footer>
    </main>
  );
}
