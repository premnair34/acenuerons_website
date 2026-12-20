import Link from 'next/link';
import LegalPage from '@/components/LegalPage';
import { site } from '@/lib/site';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';

export const metadata = pageMetadata('privacy');

const sections = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    body: (
      <>
        <p>
          This website is operated by <strong>{site.legalName}</strong> (&quot;ACENEURONS&quot;, &quot;we&quot;, &quot;us&quot;),
          with its registered office at {site.address}.
        </p>
        <p>
          For personal data collected through this website, we act as the Data Fiduciary under India&apos;s Digital
          Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025 (together, the
          &quot;DPDP law&quot;). This policy explains what we collect, why, and the choices and rights you have.
        </p>
      </>
    ),
  },
  {
    id: 'what-we-collect',
    title: 'Personal data we collect',
    body: (
      <>
        <h3>Information you give us</h3>
        <ul>
          <li><strong>Contact form:</strong> your name, email address, company, phone number, the topic you choose and your message.</li>
          <li><strong>Job applications:</strong> your CV and the details you include when you email us about a role.</li>
          <li><strong>Emails and calls:</strong> anything you share when you contact us directly.</li>
        </ul>
        <h3>Information collected automatically</h3>
        <ul>
          <li>
            <strong>Technical data:</strong> such as your IP address, browser type and the pages you visit, recorded in
            server logs by our hosting provider to keep the site secure and working.
          </li>
          <li>
            <strong>Analytics:</strong> if analytics is enabled, Google Analytics uses cookies to tell us how visitors
            use the site (for example, which pages are viewed). See section 7.
          </li>
        </ul>
        <p>We do not ask for sensitive information such as financial details, health data or government ID numbers through this website. Please do not send it to us.</p>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How we use your data',
    body: (
      <>
        <ul>
          <li>To respond to your enquiry and discuss our services with you.</li>
          <li>To consider your application if you apply for a role.</li>
          <li>To keep the website secure, prevent spam and abuse, and fix problems.</li>
          <li>To understand how the website is used and improve it, if analytics is enabled.</li>
          <li>To meet our legal obligations.</li>
        </ul>
        <p>We do not sell your personal data, and we do not use it for purposes unrelated to the reason you gave it to us.</p>
      </>
    ),
  },
  {
    id: 'legal-basis',
    title: 'Consent and lawful use',
    body: (
      <>
        <p>
          When you submit the contact form, we ask for your consent to use your details to respond to you. You can
          withdraw your consent at any time by writing to <a href={site.grievanceEmailHref}>{site.grievanceEmail}</a>.
          Withdrawing consent does not affect anything we did before, but we will stop using your data for that
          purpose, except where we must keep it by law.
        </p>
        <p>Where the DPDP law allows, we may also process data for certain legitimate uses, such as complying with the law or responding to a legal request.</p>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    body: (
      <>
        <p>We share personal data only with service providers that help us run this website and our business, and only as much as they need:</p>
        <ul>
          <li><strong>Website hosting:</strong> [GitHub, Inc. (GitHub Pages)], which hosts this website.</li>
          <li><strong>Contact form:</strong> [Formspree], which receives contact form messages and forwards them to our team.</li>
          <li><strong>Analytics:</strong> [Google LLC], if Google Analytics is enabled.</li>
          <li><strong>Email and office tools:</strong> [the email provider we use for business email].</li>
        </ul>
        <p>These providers act on our instructions. We may also disclose data where the law requires it, or to protect our rights or the safety of others.</p>
      </>
    ),
  },
  {
    id: 'transfers',
    title: 'Data stored outside India',
    body: (
      <p>
        Some of our service providers may store or process data on servers outside India. Where this happens, we
        rely on providers that protect data appropriately, and we follow any restrictions the Government of India
        sets under the DPDP law.
      </p>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and analytics',
    body: (
      <>
        <p>This website itself does not use advertising cookies. If Google Analytics is enabled, it places cookies that help us measure visits and page views.</p>
        <p>
          You can block or delete cookies in your browser settings, and you can opt out of Google Analytics with
          Google&apos;s browser add-on. The website works without these cookies.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    body: (
      <ul>
        <li><strong>Enquiries:</strong> for as long as needed to respond and follow up, and then for [up to 2 years] unless you ask us to delete it sooner.</li>
        <li><strong>Job applications:</strong> for [up to 12 months] so we can consider you for future roles, unless you ask us to delete it sooner.</li>
        <li><strong>Server logs:</strong> for the period our hosting provider keeps them for security.</li>
      </ul>
    ),
  },
  {
    id: 'security',
    title: 'How we protect it',
    body: (
      <p>
        We use reasonable security safeguards, including encrypted connections (HTTPS), access only for people who
        need it, and providers with strong security practices. No method of transmission over the internet is
        completely secure, but we work to protect your data and will notify you and the Data Protection Board of
        India of a personal data breach where the law requires it.
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    body: (
      <>
        <p>Under the DPDP law, you can ask us to:</p>
        <ul>
          <li>Tell you what personal data we hold about you and how we use it.</li>
          <li>Correct, complete or update your data.</li>
          <li>Erase your data, where we no longer need to keep it.</li>
          <li>Withdraw consent you have given.</li>
          <li>Nominate someone to exercise your rights if you die or become unable to do so.</li>
        </ul>
        <p>
          To make a request, email <a href={site.grievanceEmailHref}>{site.grievanceEmail}</a>. We may need to verify
          your identity before acting on it.
        </p>
      </>
    ),
  },
  {
    id: 'grievance',
    title: 'Grievance Officer',
    body: (
      <>
        <p>If you have a concern about how we handle your personal data, please contact our Grievance Officer:</p>
        <p>
          <strong>{site.grievanceOfficer}</strong><br />
          {site.legalName}<br />
          {site.address}<br />
          Email: <a href={site.grievanceEmailHref}>{site.grievanceEmail}</a>
        </p>
        <p>
          We will respond within the time required by law. If you are not satisfied with our response, you may
          complain to the Data Protection Board of India.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        This website is meant for businesses and professionals. It is not directed at children under 18, and we do not
        knowingly collect their personal data. If you believe a child has sent us personal data, please contact us and
        we will delete it.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        We may update this policy from time to time. The &quot;Last updated&quot; date at the top shows when it last
        changed. If the changes are significant, we will make that clear on this page.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact us',
    body: (
      <p>
        Questions about this policy? Email <a href={site.grievanceEmailHref}>{site.grievanceEmail}</a> or use our{' '}
        <Link href="/contact">contact page</Link>.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('privacy')} />
      <LegalPage
        eyebrow="Privacy Policy"
        title="Your privacy matters."
        lead="How ACENEURONS collects, uses and protects personal data shared through this website."
        sections={sections}
      />
    </>
  );
}
