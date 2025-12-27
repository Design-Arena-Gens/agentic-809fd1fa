'use client';

import { useState } from 'react';
import styles from './Scanner.module.css';

interface ScannerProps {
  onScanComplete: (results: any) => void;
}

export default function Scanner({ onScanComplete }: ScannerProps) {
  const [url, setUrl] = useState('');
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');

  const handleScan = async () => {
    if (!url) {
      setError('Please enter a website URL');
      return;
    }

    // Basic URL validation
    try {
      new URL(url.startsWith('http') ? url : `https://${url}`);
    } catch {
      setError('Please enter a valid URL');
      return;
    }

    setError('');
    setScanning(true);

    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Scan failed');
      }

      onScanComplete(data);
    } catch (err: any) {
      setError(err.message || 'Failed to scan website');
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className={styles.scanner}>
      <h2 className={styles.title}>Website Compliance Scanner</h2>
      <p className={styles.description}>
        Enter your website URL to scan for ADA/WCAG accessibility issues and global privacy compliance (GDPR, CCPA, LGPD, PIPEDA, UK GDPR).
      </p>

      <div className={styles.inputGroup}>
        <input
          type="text"
          className={styles.input}
          placeholder="https://yourwebsite.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={scanning}
          onKeyPress={(e) => e.key === 'Enter' && handleScan()}
        />
        <button
          className={styles.scanButton}
          onClick={handleScan}
          disabled={scanning}
        >
          {scanning ? 'Scanning...' : 'Scan Website'}
        </button>
      </div>

      {error && (
        <div className={styles.error}>
          {error}
        </div>
      )}

      {scanning && (
        <div className={styles.scanningIndicator}>
          <div className={styles.spinner}></div>
          <p>Analyzing your website for compliance issues...</p>
          <div className={styles.scanSteps}>
            <div className={styles.step}>✓ Fetching website content</div>
            <div className={styles.step}>✓ Checking accessibility (WCAG 2.1)</div>
            <div className={styles.step}>✓ Analyzing privacy compliance</div>
            <div className={styles.step}>✓ Scanning cookie implementations</div>
          </div>
        </div>
      )}

      <div className={styles.features}>
        <div className={styles.feature}>
          <div className={styles.featureIcon}>♿</div>
          <h3>Accessibility</h3>
          <p>ADA & WCAG 2.1 compliance scanning</p>
        </div>
        <div className={styles.feature}>
          <div className={styles.featureIcon}>🔒</div>
          <h3>Privacy</h3>
          <p>GDPR, CCPA, LGPD, PIPEDA compliance</p>
        </div>
        <div className={styles.feature}>
          <div className={styles.featureIcon}>🍪</div>
          <h3>Cookies</h3>
          <p>Cookie consent & tracking analysis</p>
        </div>
      </div>
    </div>
  );
}
