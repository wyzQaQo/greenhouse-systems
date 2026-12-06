import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { baseMetadata } from "@/lib/i18n-meta";
import { companyInfo } from "@/data/navigation";
import LegalPageShell from "@/components/legal/LegalPageShell";

type Props = { params: Promise<{ locale: string }> };

const TITLE = "Privacy Policy | VERDANT AUTOMATION";
const DESCRIPTION =
  "How VERDANT AUTOMATION collects, uses, stores and protects personal information submitted through 100shade.com, including inquiry forms, email and analytics data.";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? raw : routing.defaultLocale;
  const b = baseMetadata(locale, "/privacy");
  return {
    ...b,
    title: { absolute: TITLE },
    description: DESCRIPTION,
    openGraph: { ...b.openGraph, title: TITLE, description: DESCRIPTION },
  };
}

export default function PrivacyPage() {
  return (
    <LegalPageShell
      title={
        <>
          Privacy <span className="text-[#F59E0B]">Policy</span>
        </>
      }
      intro="This policy explains what personal information we collect when you use this website or contact us, why we collect it, and the choices you have."
      updated="December 6, 2026"
    >
      <div>
        <h2>1. Who we are</h2>
        <p>
          This website is operated by {companyInfo.name} (“we”, “us”, “our”), a manufacturer of
          commercial greenhouse shading and drive systems. Our registered place of business is{" "}
          {companyInfo.address}. You can reach us about privacy matters at{" "}
          <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a> or {companyInfo.phone}.
        </p>
      </div>

      <div>
        <h2>2. Information we collect</h2>
        <h3>Information you provide</h3>
        <ul>
          <li>Contact details such as your name, company, email address, phone number and country.</li>
          <li>Project information you send us, such as greenhouse dimensions, product requirements, quantities and delivery destinations.</li>
          <li>The content of messages you send through our contact form, email, phone or messaging apps.</li>
        </ul>
        <h3>Information collected automatically</h3>
        <ul>
          <li>Technical data such as IP address, browser type, device type, operating system, referring page and pages visited.</li>
          <li>Aggregated usage statistics collected through analytics tools (see Section 5).</li>
        </ul>
      </div>

      <div>
        <h2>3. How we use information</h2>
        <ul>
          <li>To respond to inquiries and prepare quotations, specifications and lead times.</li>
          <li>To process and fulfil orders, arrange shipping and provide after-sales support.</li>
          <li>To improve our website, products and customer service.</li>
          <li>To send commercial communications where you have asked for them or where permitted by law.</li>
          <li>To comply with legal, tax and accounting obligations and to protect our legitimate business interests.</li>
        </ul>
      </div>

      <div>
        <h2>4. Legal bases for processing</h2>
        <p>
          Where data protection laws such as the GDPR apply, we process personal information on the
          following bases: your consent (for example, when you submit an inquiry or opt in to
          marketing); performance of a contract or steps taken at your request before entering a
          contract; compliance with legal obligations; and our legitimate interests in operating and
          improving our business, balanced against your rights.
        </p>
      </div>

      <div>
        <h2>5. Cookies and analytics</h2>
        <p>
          This website may use cookies and similar technologies to remember preferences and to
          measure traffic through analytics services. Analytics data is used in aggregate to
          understand how visitors use the site. You can block or delete cookies in your browser
          settings; some features may not work as intended if you do.
        </p>
      </div>

      <div>
        <h2>6. Sharing information</h2>
        <p>
          We do not sell personal information. We may share it with service providers that help us
          operate the website, host data, provide analytics, arrange logistics or process payments,
          and with professional advisers, authorities or counterparties where required by law or
          necessary to fulfil your order. These recipients are expected to protect the information
          and use it only for the purposes we specify.
        </p>
      </div>

      <div>
        <h2>7. International transfers</h2>
        <p>
          We operate internationally, so your information may be stored or processed in countries
          other than your own, including China, where our business is based. Where required, we take
          steps designed to ensure that transfers are protected by appropriate safeguards.
        </p>
      </div>

      <div>
        <h2>8. Retention</h2>
        <p>
          We keep personal information only for as long as needed for the purposes described above,
          including to satisfy contractual, legal, tax and accounting requirements. When it is no
          longer needed, we delete or anonymise it.
        </p>
      </div>

      <div>
        <h2>9. Your rights</h2>
        <p>
          Depending on where you live, you may have the right to access, correct, delete, restrict or
          object to the processing of your personal information, to withdraw consent, and to request
          a portable copy of the data you provided. To exercise any of these rights, contact us at{" "}
          <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>. You may also have the
          right to complain to your local data protection authority.
        </p>
      </div>

      <div>
        <h2>10. Security</h2>
        <p>
          We use reasonable technical and organisational measures to protect personal information
          against unauthorised access, loss or misuse. No method of transmission over the internet is
          completely secure, so we cannot guarantee absolute security.
        </p>
      </div>

      <div>
        <h2>11. Children</h2>
        <p>
          This website is intended for business users and is not directed at children. We do not
          knowingly collect personal information from children.
        </p>
      </div>

      <div>
        <h2>12. Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The date at the top of this page shows when it
          was last revised, and the current version always applies to your use of the website.
        </p>
      </div>

      <div>
        <h2>13. Contact us</h2>
        <p>
          Questions about this policy or your personal information can be sent to{" "}
          <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a> or by post to{" "}
          {companyInfo.address}.
        </p>
      </div>
    </LegalPageShell>
  );
}
