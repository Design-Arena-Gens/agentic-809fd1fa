'use client';

import styles from './Dashboard.module.css';

interface DashboardProps {
  results: any;
}

export default function Dashboard({ results }: DashboardProps) {
  const downloadReport = () => {
    const reportText = `
ComplyMe Compliance Report
Generated: ${new Date().toLocaleString()}
Website: ${results.url}

=== COMPLIANCE SCORES ===
Overall Score: ${results.overallScore}/100
Accessibility: ${results.accessibility.score}/100
Privacy: ${results.privacy.score}/100
Cookies: ${results.cookies.score}/100

=== ACCESSIBILITY ISSUES (${results.accessibility.issues.length}) ===
${results.accessibility.issues.map((issue: any, i: number) =>
  `${i + 1}. [${issue.severity}] ${issue.description}\n   Fix: ${issue.fix}`
).join('\n')}

=== PRIVACY ISSUES (${results.privacy.issues.length}) ===
${results.privacy.issues.map((issue: any, i: number) =>
  `${i + 1}. [${issue.regulation}] ${issue.description}\n   Fix: ${issue.fix}`
).join('\n')}

=== COOKIE ISSUES (${results.cookies.issues.length}) ===
${results.cookies.issues.map((issue: any, i: number) =>
  `${i + 1}. ${issue.description}\n   Fix: ${issue.fix}`
).join('\n')}

=== RECOMMENDATIONS ===
${results.recommendations.join('\n')}
    `.trim();

    const blob = new Blob([reportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `complyme-report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#22c55e';
    if (score >= 60) return '#eab308';
    return '#ef4444';
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h2 className={styles.title}>Compliance Dashboard</h2>
        <button className={styles.downloadButton} onClick={downloadReport}>
          Download Report
        </button>
      </div>

      <div className={styles.websiteInfo}>
        <strong>Website:</strong> {results.url}
      </div>

      <div className={styles.scores}>
        <div className={styles.scoreCard} style={{ borderColor: getScoreColor(results.overallScore) }}>
          <div className={styles.scoreValue} style={{ color: getScoreColor(results.overallScore) }}>
            {results.overallScore}
          </div>
          <div className={styles.scoreLabel}>Overall Score</div>
        </div>
        <div className={styles.scoreCard} style={{ borderColor: getScoreColor(results.accessibility.score) }}>
          <div className={styles.scoreValue} style={{ color: getScoreColor(results.accessibility.score) }}>
            {results.accessibility.score}
          </div>
          <div className={styles.scoreLabel}>Accessibility</div>
        </div>
        <div className={styles.scoreCard} style={{ borderColor: getScoreColor(results.privacy.score) }}>
          <div className={styles.scoreValue} style={{ color: getScoreColor(results.privacy.score) }}>
            {results.privacy.score}
          </div>
          <div className={styles.scoreLabel}>Privacy</div>
        </div>
        <div className={styles.scoreCard} style={{ borderColor: getScoreColor(results.cookies.score) }}>
          <div className={styles.scoreValue} style={{ color: getScoreColor(results.cookies.score) }}>
            {results.cookies.score}
          </div>
          <div className={styles.scoreLabel}>Cookies</div>
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>
          ♿ Accessibility Issues ({results.accessibility.issues.length})
        </h3>
        <div className={styles.issuesList}>
          {results.accessibility.issues.map((issue: any, index: number) => (
            <div key={index} className={styles.issue}>
              <div className={styles.issueHeader}>
                <span className={`${styles.severity} ${styles[issue.severity.toLowerCase()]}`}>
                  {issue.severity}
                </span>
                <span className={styles.issueTitle}>{issue.description}</span>
              </div>
              <div className={styles.issueFix}>
                <strong>Fix:</strong> {issue.fix}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>
          🔒 Privacy Compliance Issues ({results.privacy.issues.length})
        </h3>
        <div className={styles.issuesList}>
          {results.privacy.issues.map((issue: any, index: number) => (
            <div key={index} className={styles.issue}>
              <div className={styles.issueHeader}>
                <span className={styles.regulation}>{issue.regulation}</span>
                <span className={styles.issueTitle}>{issue.description}</span>
              </div>
              <div className={styles.issueFix}>
                <strong>Fix:</strong> {issue.fix}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>
          🍪 Cookie Issues ({results.cookies.issues.length})
        </h3>
        <div className={styles.issuesList}>
          {results.cookies.issues.map((issue: any, index: number) => (
            <div key={index} className={styles.issue}>
              <div className={styles.issueHeader}>
                <span className={styles.issueTitle}>{issue.description}</span>
              </div>
              <div className={styles.issueFix}>
                <strong>Fix:</strong> {issue.fix}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>💡 Recommendations</h3>
        <ul className={styles.recommendations}>
          {results.recommendations.map((rec: string, index: number) => (
            <li key={index}>{rec}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
