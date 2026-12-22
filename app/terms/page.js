import Link from 'next/link';
import LegalPage from '@/components/LegalPage';
import { site } from '@/lib/site';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';

export const metadata = pageMetadata('terms');

const sections = [
  {
    id: 'acceptance',
    title: 'Acceptance of these terms',
    body: (
      <>
        <p>
          This website is owned and operated by <strong>{site.legalName}</strong> (&quot;ACENEURONS&quot;,
          &quot;we&quot;, &quot;us&quot;), with its registered office at {site.address}.
        </p>
        <p>
          By using this website, you agree to these Terms &amp; Conditions and to our{' '}
          <Link href="/privacy-policy">Privacy Policy</Link>. If you do not agree, please do not use the website.
        </p>
      </>
    ),
  },
  {
    id: 'about-site',
    title: 'About this website',
    body: (
      <p>
        This website provides general information about ACENEURONS and our data engineering, ETL &amp; ELT, data
        analytics and data talent services. Any services we provide are governed by a separate written agreement
        between ACENEURONS and the client, not by these terms.
      </p>
    ),
  },
  {
    id: 'use',
    title: 'Using the website',
    body: (
      <>
        <p>You agree to use this website lawfully and not to:</p>
        <ul>
          <li>Try to gain unauthorized access to the website, its servers or connected systems.</li>
          <li>Introduce viruses, malware or anything harmful, or disrupt the website&apos;s operation.</li>
          <li>Use automated tools to scrape or copy content in bulk without our written permission.</li>
          <li>Send false, misleading, unlawful or abusive content through our forms.</li>
          <li>Impersonate any person or misrepresent your connection with a company.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'ip',
    title: 'Intellectual property',
    body: (
      <>
        <p>
          The ACENEURONS name, logo, website design, text and graphics belong to ACENEURONS or its licensors and are
          protected by intellectual property laws. You may view and share pages for your own reference, but you may not
          copy, modify, republish or use our content or brand for commercial purposes without our written permission.
        </p>
        <p>
          Other company names, product names and logos shown on this website belong to their respective owners. Showing
          them does not mean those companies endorse ACENEURONS unless we say so.
        </p>
      </>
    ),
  },
  {
    id: 'no-advice',
    title: 'Information only, no professional advice',
    body: (
      <p>
        Content on this website, including articles and insights, is for general information. It is not professional,
        technical, legal or financial advice for your situation. Please talk to us before relying on it for a decision.
      </p>
    ),
  },
  {
    id: 'accuracy',
    title: 'Accuracy and availability',
    body: (
      <p>
        We work to keep the website accurate and available, but we do not guarantee that it is complete, error-free,
        up to date or always available. We may change, suspend or remove any part of the website at any time without
        notice. The website is provided &quot;as is&quot;.
      </p>
    ),
  },
  {
    id: 'links',
    title: 'Links to other websites',
    body: (
      <p>
        This website may link to websites run by others. We do not control them and are not responsible for their
        content, security or privacy practices. Visiting them is at your own risk.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    body: (
      <p>
        To the extent permitted by law, ACENEURONS is not liable for any indirect, incidental or consequential loss,
        or for loss of data, profit or business, arising from your use of, or inability to use, this website. Nothing
        in these terms limits any liability that cannot be limited under applicable law.
      </p>
    ),
  },
  {
    id: 'indemnity',
    title: 'Indemnity',
    body: (
      <p>
        You agree to compensate ACENEURONS for any loss or claim that arises because you used this website in breach
        of these terms or the law.
      </p>
    ),
  },
  {
    id: 'privacy',
    title: 'Privacy',
    body: (
      <p>
        Our <Link href="/privacy-policy">Privacy Policy</Link> explains how we handle personal data you share through
        this website, including through our contact form.
      </p>
    ),
  },
  {
    id: 'law',
    title: 'Governing law and jurisdiction',
    body: (
      <p>
        These terms are governed by the laws of India. Any dispute relating to this website is subject to the
        exclusive jurisdiction of the courts at {site.jurisdictionCity}, India.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: (
      <p>
        We may update these terms from time to time. The &quot;Last updated&quot; date at the top shows when they
        last changed. By continuing to use the website after a change, you accept the updated terms.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact us',
    body: (
      <p>
        Questions about these terms? Email <a href={site.emailHref}>{site.email}</a> or use our{' '}
        <Link href="/contact">contact page</Link>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('terms')} />
      <LegalPage
        eyebrow="Terms & Conditions"
        title="Terms of use."
        lead="The terms that apply when you use the ACENEURONS website."
        sections={sections}
      />
    </>
  );
}
