'use client';

import { useState } from 'react';
import styles from './PolicyGenerator.module.css';

export default function PolicyGenerator() {
  const [config, setConfig] = useState({
    companyName: '',
    website: '',
    email: '',
    regions: [] as string[],
    dataTypes: [] as string[],
  });

  const [generatedPolicies, setGeneratedPolicies] = useState<any>(null);
  const [activePolicy, setActivePolicy] = useState('privacy');

  const regions = [
    { id: 'eu', name: 'European Union (GDPR)' },
    { id: 'california', name: 'California (CCPA/CPRA)' },
    { id: 'brazil', name: 'Brazil (LGPD)' },
    { id: 'canada', name: 'Canada (PIPEDA)' },
    { id: 'uk', name: 'United Kingdom (UK GDPR)' },
  ];

  const dataTypes = [
    { id: 'personal', name: 'Personal Information' },
    { id: 'financial', name: 'Financial Data' },
    { id: 'health', name: 'Health Information' },
    { id: 'location', name: 'Location Data' },
    { id: 'analytics', name: 'Analytics & Cookies' },
  ];

  const toggleRegion = (regionId: string) => {
    setConfig(prev => ({
      ...prev,
      regions: prev.regions.includes(regionId)
        ? prev.regions.filter(r => r !== regionId)
        : [...prev.regions, regionId]
    }));
  };

  const toggleDataType = (typeId: string) => {
    setConfig(prev => ({
      ...prev,
      dataTypes: prev.dataTypes.includes(typeId)
        ? prev.dataTypes.filter(t => t !== typeId)
        : [...prev.dataTypes, typeId]
    }));
  };

  const generatePolicies = () => {
    const privacyPolicy = generatePrivacyPolicy(config);
    const cookiePolicy = generateCookiePolicy(config);
    const dataProcessing = generateDataProcessingNotice(config);

    setGeneratedPolicies({
      privacy: privacyPolicy,
      cookie: cookiePolicy,
      processing: dataProcessing,
    });
  };

  const downloadPolicy = (type: string) => {
    if (!generatedPolicies) return;

    const content = generatedPolicies[type];
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${type}-policy-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyPolicy = (type: string) => {
    if (!generatedPolicies) return;
    navigator.clipboard.writeText(generatedPolicies[type]);
  };

  return (
    <div className={styles.generator}>
      <h2 className={styles.title}>Policy Generator</h2>
      <p className={styles.description}>
        Generate customized Privacy Policy, Cookie Policy, and Data Processing Notice based on your requirements and applicable regulations.
      </p>

      {!generatedPolicies ? (
        <div className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Company/Website Name *</label>
            <input
              type="text"
              className={styles.input}
              placeholder="Acme Inc."
              value={config.companyName}
              onChange={(e) => setConfig({ ...config, companyName: e.target.value })}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Website URL *</label>
            <input
              type="text"
              className={styles.input}
              placeholder="https://example.com"
              value={config.website}
              onChange={(e) => setConfig({ ...config, website: e.target.value })}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Contact Email *</label>
            <input
              type="email"
              className={styles.input}
              placeholder="privacy@example.com"
              value={config.email}
              onChange={(e) => setConfig({ ...config, email: e.target.value })}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Applicable Regions *</label>
            <div className={styles.checkboxGrid}>
              {regions.map(region => (
                <label key={region.id} className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={config.regions.includes(region.id)}
                    onChange={() => toggleRegion(region.id)}
                    className={styles.checkbox}
                  />
                  {region.name}
                </label>
              ))}
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Data Types Collected *</label>
            <div className={styles.checkboxGrid}>
              {dataTypes.map(type => (
                <label key={type.id} className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={config.dataTypes.includes(type.id)}
                    onChange={() => toggleDataType(type.id)}
                    className={styles.checkbox}
                  />
                  {type.name}
                </label>
              ))}
            </div>
          </div>

          <button
            className={styles.generateButton}
            onClick={generatePolicies}
            disabled={!config.companyName || !config.website || !config.email || config.regions.length === 0 || config.dataTypes.length === 0}
          >
            Generate Policies
          </button>
        </div>
      ) : (
        <div className={styles.results}>
          <button className={styles.backButton} onClick={() => setGeneratedPolicies(null)}>
            ← Back to Form
          </button>

          <div className={styles.policyTabs}>
            <button
              className={`${styles.tab} ${activePolicy === 'privacy' ? styles.activeTab : ''}`}
              onClick={() => setActivePolicy('privacy')}
            >
              Privacy Policy
            </button>
            <button
              className={`${styles.tab} ${activePolicy === 'cookie' ? styles.activeTab : ''}`}
              onClick={() => setActivePolicy('cookie')}
            >
              Cookie Policy
            </button>
            <button
              className={`${styles.tab} ${activePolicy === 'processing' ? styles.activeTab : ''}`}
              onClick={() => setActivePolicy('processing')}
            >
              Data Processing Notice
            </button>
          </div>

          <div className={styles.policyActions}>
            <button className={styles.actionButton} onClick={() => copyPolicy(activePolicy)}>
              Copy to Clipboard
            </button>
            <button className={styles.actionButton} onClick={() => downloadPolicy(activePolicy)}>
              Download
            </button>
          </div>

          <div className={styles.policyContent}>
            <pre>{generatedPolicies[activePolicy]}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

function generatePrivacyPolicy(config: any): string {
  return `PRIVACY POLICY

Last Updated: ${new Date().toLocaleDateString()}

1. INTRODUCTION

This Privacy Policy explains how ${config.companyName} ("we," "our," or "us") collects, uses, and protects your personal information when you visit ${config.website}.

This policy complies with: ${config.regions.map((r: string) => regions.find(reg => reg.id === r)?.name).join(', ')}

2. INFORMATION WE COLLECT

We collect the following types of information:
${config.dataTypes.map((t: string) => `- ${dataTypes.find(type => type.id === t)?.name}`).join('\n')}

3. HOW WE USE YOUR INFORMATION

We use your information to:
- Provide and maintain our services
- Improve user experience
- Communicate with you
- Comply with legal obligations
- Protect against fraud and abuse

4. YOUR RIGHTS

${config.regions.includes('eu') || config.regions.includes('uk') ? `Under GDPR, you have the right to:
- Access your personal data
- Rectify inaccurate data
- Request erasure ("right to be forgotten")
- Restrict processing
- Data portability
- Object to processing
- Withdraw consent

` : ''}${config.regions.includes('california') ? `Under CCPA/CPRA, California residents have the right to:
- Know what personal information is collected
- Know whether personal information is sold or disclosed
- Say no to the sale of personal information
- Access your personal information
- Request deletion of personal information
- Non-discrimination for exercising your rights

` : ''}${config.regions.includes('brazil') ? `Under LGPD, Brazilian users have the right to:
- Confirmation of data processing
- Access to data
- Correction of incomplete or inaccurate data
- Anonymization, blocking, or deletion of data
- Portability of data
- Information about data sharing
- Revocation of consent

` : ''}${config.regions.includes('canada') ? `Under PIPEDA, Canadian users have the right to:
- Access their personal information
- Challenge the accuracy of information
- Withdraw consent
- File complaints with the Privacy Commissioner

` : ''}
5. DATA RETENTION

We retain your personal information only as long as necessary for the purposes set out in this policy, unless a longer retention period is required by law.

6. SECURITY

We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.

7. COOKIES

We use cookies and similar tracking technologies. Please see our Cookie Policy for more information.

8. CONTACT US

For any questions about this Privacy Policy or to exercise your rights, contact us at:
Email: ${config.email}
Website: ${config.website}

9. CHANGES TO THIS POLICY

We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date.
`;
}

function generateCookiePolicy(config: any): string {
  return `COOKIE POLICY

Last Updated: ${new Date().toLocaleDateString()}

1. WHAT ARE COOKIES

Cookies are small text files stored on your device when you visit ${config.website}. They help us provide you with a better experience.

2. TYPES OF COOKIES WE USE

Essential Cookies: Required for the website to function properly
Performance Cookies: Help us understand how visitors interact with our website
Functional Cookies: Enable enhanced functionality and personalization
Targeting Cookies: Used to deliver relevant advertisements

3. YOUR COOKIE CHOICES

${config.regions.includes('eu') || config.regions.includes('uk') ? `Under GDPR, we require your explicit consent before placing non-essential cookies. You can manage your preferences through our cookie consent banner.

` : ''}${config.regions.includes('california') ? `Under CCPA, California residents can opt-out of the sale of personal information collected through cookies.

` : ''}
You can also control cookies through your browser settings:
- Chrome: Settings > Privacy and Security > Cookies
- Firefox: Options > Privacy & Security > Cookies
- Safari: Preferences > Privacy > Cookies
- Edge: Settings > Privacy > Cookies

4. THIRD-PARTY COOKIES

We may use third-party services that set cookies, including:
- Analytics providers (e.g., Google Analytics)
- Advertising networks
- Social media platforms

5. CONTACT US

For questions about our use of cookies, contact us at:
Email: ${config.email}
`;
}

function generateDataProcessingNotice(config: any): string {
  return `DATA PROCESSING NOTICE

Last Updated: ${new Date().toLocaleDateString()}

1. PURPOSE

This notice explains how ${config.companyName} processes your personal data in compliance with applicable data protection laws.

2. DATA CONTROLLER

${config.companyName}
Contact: ${config.email}
Website: ${config.website}

3. LEGAL BASIS FOR PROCESSING

We process your data based on:
- Consent: You have given clear consent
- Contract: Processing is necessary for a contract with you
- Legal obligation: Processing is necessary to comply with the law
- Legitimate interests: Processing is necessary for our legitimate interests

4. DATA CATEGORIES PROCESSED

${config.dataTypes.map((t: string) => `- ${dataTypes.find(type => type.id === t)?.name}`).join('\n')}

5. DATA RECIPIENTS

Your data may be shared with:
- Service providers and processors
- Legal and regulatory authorities
- Business partners (with your consent)

6. INTERNATIONAL TRANSFERS

${config.regions.includes('eu') || config.regions.includes('uk') ? `If we transfer your data outside the EEA/UK, we ensure appropriate safeguards are in place, such as Standard Contractual Clauses or adequacy decisions.

` : ''}
7. RETENTION PERIOD

We retain your personal data for as long as necessary to fulfill the purposes outlined in our Privacy Policy, typically:
- Account data: Duration of account + 2 years
- Transaction records: 7 years (legal requirement)
- Marketing data: Until consent is withdrawn + 1 year

8. YOUR RIGHTS

You have the right to request:
- Access to your data
- Correction of inaccurate data
- Deletion of your data
- Restriction of processing
- Data portability
- To object to processing
- To withdraw consent

To exercise these rights, contact us at ${config.email}

9. AUTOMATED DECISION-MAKING

${config.dataTypes.includes('analytics') ? `We may use automated processing for analytics and personalization. You have the right to request human review of automated decisions that significantly affect you.` : `We do not engage in automated decision-making that produces legal effects.`}

10. COMPLAINTS

You have the right to lodge a complaint with your local data protection authority if you believe your rights have been violated.
`;
}

const regions = [
  { id: 'eu', name: 'European Union (GDPR)' },
  { id: 'california', name: 'California (CCPA/CPRA)' },
  { id: 'brazil', name: 'Brazil (LGPD)' },
  { id: 'canada', name: 'Canada (PIPEDA)' },
  { id: 'uk', name: 'United Kingdom (UK GDPR)' },
];

const dataTypes = [
  { id: 'personal', name: 'Personal Information' },
  { id: 'financial', name: 'Financial Data' },
  { id: 'health', name: 'Health Information' },
  { id: 'location', name: 'Location Data' },
  { id: 'analytics', name: 'Analytics & Cookies' },
];
