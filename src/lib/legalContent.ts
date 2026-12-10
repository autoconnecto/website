export type LegalDocId = 'terms' | 'privacy' | 'refund';

/** Keep in sync with frontend/src/legal/legalContent.ts LEGAL_DOCS_VERSION. */
export const LEGAL_DOCS_VERSION = '2026-12-10.3';

export const legalDocuments: Record<
  LegalDocId,
  { title: string; updated: string; sections: Array<{ heading: string; body: string }> }
> = {
  terms: {
    title: 'Terms of Service',
    updated: '10 December 2026',
    sections: [
      {
        heading: 'Agreement',
        body: 'These Terms of Service (“Terms”) are a binding agreement between you (“Customer”, “you”) and Autoconnecto (operated by its founder from Jaipur, India — “we”, “us”). By creating an account, ticking acceptance at signup, paying for a plan, or using the Autoconnecto cloud platform (app.autoconnecto.in and related APIs — the “Service”), you agree to these Terms, the Privacy Policy, and the No Refunds & Cancellation rules. If you accept on behalf of a company, you confirm you have authority to bind that company. Do not use the Service if you do not agree.',
      },
      {
        heading: 'Who operates the service',
        body: 'Autoconnecto is operated by its founder from Jaipur, India. A registered company name and GSTIN will be shown here when they exist. GST is not registered yet, so no GST number is shown. Correspondence: Villa-71, Galaxy Enclave, Mahindra SEZ Road, Kalwara, Jaipur – 302037, India. Contact: founder@autoconnecto.in.',
      },
      {
        heading: 'Service',
        body: 'Autoconnecto provides a cloud IoT platform (device connectivity, dashboards, telemetry, alarms, rule engines, and related features). Plan features and usage limits are described on Pricing / Billing. We may change features; material removals of paid capabilities will be described in What’s new or by notice to the account owner where practical. The Service is not a life-safety, medical, nuclear, aviation, or other high-risk control system — you must not rely on it alone for injury prevention or critical safety.',
      },
      {
        heading: 'Communications',
        body: 'You agree that Autoconnecto may contact you and users you invite by email, SMS, WhatsApp, mobile push, in-app notice, phone call, or any other messaging channel you or they provide, for purposes including account verification, security, billing, plan and product notices, support, operational alerts (including alarms and rollouts when enabled), and service-related updates. Some messages are required to run the account (for example OTP and billing). Alarm and similar notification preferences can be turned on or off in the product where offered; turning a preference off does not withdraw consent for required service and billing messages. You confirm numbers and addresses you supply may be used for these messages, and that you have authority for contacts you add for your workspace.',
      },
      {
        heading: 'Accounts',
        body: 'You must provide accurate registration information and keep credentials confidential. You are responsible for activity under your workspace, including users you invite. We may suspend or terminate access for breach of these Terms, unpaid fees, suspected abuse, or legal requirement.',
      },
      {
        heading: 'Your data and devices (customer responsibility)',
        body: 'You (not Autoconnecto) are responsible for the legality of data you and your devices send to the Service — including telemetry, attributes, personal data of end users or occupants, and any sensitive categories. You confirm you have a lawful basis and any required notices or consents under applicable law (including India’s Digital Personal Data Protection Act where it applies, and other laws that apply to you). You will not upload content you are not entitled to process. You indemnify Autoconnecto against claims arising from your data, devices, or end users.',
      },
      {
        heading: 'Acceptable use',
        body: 'You must not: misuse the Service; attempt to bypass plan limits or security; interfere with other customers; reverse engineer except where law forbids that restriction; use the Service for illegal activity, sanctions evasion, spam, cryptocurrency mining on our infrastructure, or to attack networks; or resell the hosted Service as a competing IoT cloud without our written consent. We may remove content or suspend accounts that violate this section.',
      },
      {
        heading: 'Paid plans and payment processor',
        body: 'Paid subscriptions are billed through Dodo Payments (merchant of record). By starting checkout or a subscription you authorise recurring charges for the selected plan and billing period until you cancel, and you also agree to Dodo’s Buyer Terms (https://dodopayments.com/legal/buyer-terms) for the payment transaction. Prices may be shown in INR or USD as offered. Taxes may be collected as required. Our measurement of usage for plan limits is final for billing disputes unless you raise a good-faith dispute promptly.',
      },
      {
        heading: 'No refunds; cancellation',
        body: 'Autoconnecto does not offer refunds. You may cancel before the next renewal so you are not charged again; fees already paid for the current period are not returned, except where Indian law requires otherwise. Details: No Refunds & Cancellation.',
      },
      {
        heading: 'Intellectual property',
        body: 'Autoconnecto and its licensors own the Service software, documentation, brands, and related IP. You retain ownership of your device data and content. You grant us a limited licence to host, process, transmit, and display that content solely to provide the Service. Feedback you give may be used to improve the product without obligation to you.',
      },
      {
        heading: 'Disclaimer',
        body: 'The Service is provided “as is” and “as available”. To the fullest extent permitted by law we disclaim warranties of merchantability, fitness for a particular purpose, uninterrupted or error-free operation, and non-infringement.',
      },
      {
        heading: 'Limitation of liability',
        body: 'To the extent permitted by law, Autoconnecto’s total liability arising from the Service in any twelve-month period is limited to the fees you paid us for the Service in those twelve months (or, if none, ₹8,000). We are not liable for indirect, incidental, special, consequential, or lost-profit damages, or for loss of telemetry or downtime, except where Indian law does not allow that exclusion.',
      },
      {
        heading: 'Changes to these Terms',
        body: 'We may update these Terms by posting a new version with an updated date on the Service and at www.autoconnecto.in/terms. Continued use after the effective date means you accept the updated Terms. If a change materially reduces your rights on a paid plan, we will note it in What’s new or notify the account owner where practical.',
      },
      {
        heading: 'Force majeure',
        body: 'We are not liable for delay or failure caused by events beyond reasonable control, including internet or power failures, cyber-attacks, labour disputes, natural disasters, war, epidemic restrictions, or acts of government.',
      },
      {
        heading: 'Governing law and disputes',
        body: 'These Terms are governed by the laws of India. Any legal dispute, claim, or proceeding arising out of or relating to these Terms, the Privacy Policy, the No Refunds & Cancellation rules, or the Service shall be subject to the exclusive jurisdiction of the competent courts at Jaipur, Rajasthan, India. You and Autoconnecto agree to that venue. This does not take away mandatory consumer protections under Indian law that cannot be waived.',
      },
      {
        heading: 'Contact',
        body: 'Questions: founder@autoconnecto.in · Autoconnecto, Villa-71, Galaxy Enclave, Mahindra SEZ Road, Kalwara, Jaipur – 302037, India.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    updated: '10 December 2026',
    sections: [
      {
        heading: 'Who we are',
        body: 'Autoconnecto is operated by its founder from Jaipur, India. Privacy and grievance contact: founder@autoconnecto.in. Address: Villa-71, Galaxy Enclave, Mahindra SEZ Road, Kalwara, Jaipur – 302037, India. GST is not registered yet. This policy covers the Autoconnecto websites, app, APIs, and related hosted services.',
      },
      {
        heading: 'Data we process',
        body: 'Account data (name, email, password hash or auth tokens), workspace and membership metadata, device and asset metadata, telemetry and attributes you send from devices, dashboards and configuration you create, billing and subscription status, support messages, and technical logs (IP, user agent, approximate region) needed to run and secure the Service. Optional: push notification tokens when you enable mobile alerts; alarm email preferences you choose.',
      },
      {
        heading: 'Roles for IoT and end-user data',
        body: 'For account and billing data we determine purposes as a platform operator. For telemetry and any personal data of your end users, occupants, or employees that you ingest through devices or the API, you are the data fiduciary / controller — you decide what to collect and why. We process that data on your instructions to provide the Service. You must ensure you have the right to send that data to us.',
      },
      {
        heading: 'How we use data',
        body: 'To provide and secure the Service, authenticate users, apply plan limits, send messages (email, SMS, WhatsApp, push, or other channels as described in the Terms), process payments via our payment partner, improve reliability, and comply with law. We do not sell your personal data.',
      },
      {
        heading: 'Communications and contact details',
        body: 'When you sign up or add users, we may use the email addresses, phone numbers, and messaging IDs you provide to send service, security, billing, support, and (when enabled) alarm or rollout notices. Message delivery may use Zoho CPaaS, Brevo, Firebase Cloud Messaging, telecom / WhatsApp / SMS providers, or similar processors. You can adjust optional notification preferences in the product; required account and billing messages may still be sent.',
      },
      {
        heading: 'Processors and hosting',
        body: 'Hosted production for the app and API currently runs on Autoconnecto’s AIC infrastructure. Transactional email is sent via Zoho CPaaS and/or Brevo. Payments are processed by Dodo Payments (merchant of record). Mobile push may use Firebase Cloud Messaging when enabled. SMS, WhatsApp, or other messaging may use third-party providers when those channels are turned on. Public marketing pages and documentation may use separate hosting/CDN. Processors may handle data in their operating regions. “Built in India” describes the product and INR pricing; it does not mean every subprocesser is inside India.',
      },
      {
        heading: 'Retention',
        body: 'Telemetry and logs are retained according to your plan limits and operational needs. Account and billing records are kept as required for tax, dispute, and legal obligations. You may request account deletion; we will delete or anonymise personal data that is no longer required, subject to those obligations.',
      },
      {
        heading: 'Your rights',
        body: 'You may access, correct, or request deletion of personal data we hold about you as an account holder by contacting founder@autoconnecto.in. Indian users may exercise rights under applicable law, including the Digital Personal Data Protection Act when in force for our processing. We will respond within a reasonable period.',
      },
      {
        heading: 'Security',
        body: 'We use industry-typical controls (TLS in transit, access controls, password hashing for local accounts). No method of transmission or storage is perfectly secure; report suspected incidents to founder@autoconnecto.in.',
      },
      {
        heading: 'Children',
        body: 'The Service is aimed at business and professional users. It is not directed at children under 18.',
      },
      {
        heading: 'Changes',
        body: 'We may update this Privacy Policy by posting a new version with an updated date. Continued use after the effective date means you accept the update.',
      },
      {
        heading: 'Contact',
        body: 'Privacy and grievance requests: founder@autoconnecto.in.',
      },
    ],
  },
  refund: {
    title: 'No Refunds & Cancellation',
    updated: '10 December 2026',
    sections: [
      {
        heading: 'No refunds',
        body: 'Autoconnecto has no refund policy that returns money after payment. Subscription fees are non-refundable once checkout has completed and the paid plan is active, or once you have signed in on a paid entitlement, except where Indian law requires a refund. We do not refund partial billing periods, unused capacity, unused DP/s, Insight add-ons, or downgrades mid-cycle.',
      },
      {
        heading: 'Cancellation (stop future charges)',
        body: 'You may cancel from Billing → Cancel subscription. Cancellation takes effect at the end of the current billing period unless stated otherwise; you keep access until then. No further charges apply after the period ends. Returning to Free is via cancel at period end, not by selecting Free on a plan card while paid. Cancellation is not a refund.',
      },
      {
        heading: 'Plan changes',
        body: 'Upgrades and downgrades use Dodo Payments proration where offered. Upgrades may charge a prorated amount immediately. Downgrades typically apply at the next billing date with no credit back for unused time. Insight add-ons follow the same paid-period rules when disabled.',
      },
      {
        heading: 'Failed payments',
        body: 'If renewal fails, your account may enter a grace period and then suspension. Data is preserved; access is restored when payment succeeds.',
      },
      {
        heading: 'Payment disputes',
        body: 'Paid checkouts collect acceptance of Terms, Privacy, and these no-refunds rules where enabled on the payment page. Chargebacks for services already delivered may lead to suspension. Contact founder@autoconnecto.in before disputing a charge.',
      },
      {
        heading: 'Contact',
        body: 'Billing questions: founder@autoconnecto.in',
      },
    ],
  },
};
