'use client';

import { useState } from 'react';
import styles from './ScriptGenerator.module.css';

export default function ScriptGenerator() {
  const [copied, setCopied] = useState(false);
  const [config, setConfig] = useState({
    position: 'bottom',
    theme: 'light',
    languages: ['en', 'es', 'fr', 'de'],
    accessibility: true,
  });

  const scriptCode = `<!-- ComplyMe Compliance Script -->
<script>
(function() {
  window.complyMeConfig = ${JSON.stringify(config, null, 2)};
  var script = document.createElement('script');
  script.src = 'https://cdn.complyme.com/v1/complyme.min.js';
  script.async = true;
  document.head.appendChild(script);
})();
</script>`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(scriptCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.generator}>
      <h2 className={styles.title}>Compliance Script Generator</h2>
      <p className={styles.description}>
        Generate a one-line script that automatically handles cookie consent, regional compliance, and basic accessibility fixes.
      </p>

      <div className={styles.features}>
        <div className={styles.featureCard}>
          <h3>🌍 Auto-Detect Region</h3>
          <p>Automatically detects visitor location and shows the correct cookie consent banner for their region</p>
        </div>
        <div className={styles.featureCard}>
          <h3>🍪 Cookie Management</h3>
          <p>Blocks non-essential cookies until user accepts, fully compliant with GDPR/CCPA</p>
        </div>
        <div className={styles.featureCard}>
          <h3>♿ Accessibility</h3>
          <p>Applies basic ADA fixes including alt text suggestions and contrast alerts</p>
        </div>
        <div className={styles.featureCard}>
          <h3>📱 Mobile Ready</h3>
          <p>Fully responsive design that works on all devices and screen sizes</p>
        </div>
      </div>

      <div className={styles.config}>
        <h3 className={styles.configTitle}>Configuration</h3>

        <div className={styles.configGroup}>
          <label className={styles.label}>Banner Position</label>
          <select
            className={styles.select}
            value={config.position}
            onChange={(e) => setConfig({ ...config, position: e.target.value })}
          >
            <option value="bottom">Bottom</option>
            <option value="top">Top</option>
            <option value="center">Center Modal</option>
          </select>
        </div>

        <div className={styles.configGroup}>
          <label className={styles.label}>Theme</label>
          <select
            className={styles.select}
            value={config.theme}
            onChange={(e) => setConfig({ ...config, theme: e.target.value })}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="auto">Auto (matches system)</option>
          </select>
        </div>

        <div className={styles.configGroup}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={config.accessibility}
              onChange={(e) => setConfig({ ...config, accessibility: e.target.checked })}
              className={styles.checkbox}
            />
            Enable automatic accessibility fixes
          </label>
        </div>
      </div>

      <div className={styles.scriptSection}>
        <div className={styles.scriptHeader}>
          <h3 className={styles.scriptTitle}>Your Script</h3>
          <button className={styles.copyButton} onClick={copyToClipboard}>
            {copied ? '✓ Copied!' : 'Copy Script'}
          </button>
        </div>
        <pre className={styles.codeBlock}>
          <code>{scriptCode}</code>
        </pre>
      </div>

      <div className={styles.instructions}>
        <h3 className={styles.instructionsTitle}>Installation Instructions</h3>
        <ol className={styles.instructionsList}>
          <li>Copy the script above</li>
          <li>Paste it in the &lt;head&gt; section of your website, before the closing &lt;/head&gt; tag</li>
          <li>The script will automatically load and start protecting your visitors</li>
          <li>Test your implementation by visiting your site from different regions (use a VPN)</li>
        </ol>
      </div>

      <div className={styles.info}>
        <h4>What This Script Does:</h4>
        <ul>
          <li>Detects visitor's geographic location using their IP address</li>
          <li>Shows region-specific cookie consent banners (EU: GDPR, California: CCPA, etc.)</li>
          <li>Blocks all non-essential cookies and tracking scripts until user consents</li>
          <li>Logs all consent decisions for compliance audit trails</li>
          <li>Scans for common accessibility issues and provides inline fixes</li>
          <li>Provides keyboard navigation support for all interactive elements</li>
          <li>Works with Google Analytics, Facebook Pixel, and other common tracking tools</li>
        </ul>
      </div>
    </div>
  );
}
