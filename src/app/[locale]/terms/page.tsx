import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { baseMetadata } from "@/lib/i18n-meta";
import { companyInfo } from "@/data/navigation";
import LegalPageShell from "@/components/legal/LegalPageShell";

type Props = { params: Promise<{ locale: string }> };

const TITLE = "Terms of Service | VERDANT AUTOMATION";
const DESCRIPTION =
  "Terms governing use of 100shade.com and the basis on which VERDANT AUTOMATION provides quotations, products and support for commercial greenhouse shading and drive systems.";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? raw : routing.defaultLocale;
  const b = baseMetadata(locale, "/terms");
  return {
    ...b,
    title: { absolute: TITLE },
    description: DESCRIPTION,
    openGraph: { ...b.openGraph, title: TITLE, description: DESCRIPTION },
  };
}

export default function TermsPage() {
  return (
    <LegalPageShell
      title={
        <>
          Terms of <span className="text-[#F59E0B]">Service</span>
        </>
      }
      intro="These terms govern your use of this website. Sales of products are governed by the quotation and sales contract agreed with you."
      updated="December 6, 2026"
    >
      <div>
        <h2>1. Agreement to these terms</h2>
        <p>
          This website is operated by {companyInfo.name} (“we”, “us”, “our”). By accessing or using
          this website, you agree to these terms. If you do not agree, please do not use the website.
        </p>
      </div>

      <div>
        <h2>2. Use of the website</h2>
        <p>
          You may use this website for lawful business purposes only. You must not attempt to gain
          unauthorised access to the site or its systems, interfere with its operation, scrape it in
          a way that places an unreasonable load on our infrastructure, or use it to distribute
          unlawful or harmful content.
        </p>
      </div>

      <div>
        <h2>3. Product information</h2>
        <p>
          Descriptions, images, specifications and performance figures on this website are provided
          for general information and may be updated or changed without notice. They do not
          constitute a binding offer. The specifications that apply to your order are those stated in
          the quotation and sales contract accepted by both parties.
        </p>
      </div>

      <div>
        <h2>4. Quotations and orders</h2>
        <ul>
          <li>Quotations are valid for the period stated in them, or otherwise for 30 days from issue unless agreed otherwise in writing.</li>
          <li>An order becomes binding only when we confirm it in writing or begin fulfilment.</li>
          <li>Lead times are estimates and may be affected by production capacity, material availability, shipping schedules and events outside our reasonable control.</li>
          <li>Custom-engineered products may require technical review and written approval of specifications before production.</li>
        </ul>
      </div>

      <div>
        <h2>5. Prices and payment</h2>
        <p>
          Prices, currency, payment methods and payment schedules are set out in the applicable
          quotation or contract. Unless stated otherwise, prices exclude taxes, duties and freight
          unless expressly included.
        </p>
      </div>

      <div>
        <h2>6. Shipping and delivery</h2>
        <p>
          Delivery terms, including Incoterms, ports and risk transfer, are stated in the applicable
          quotation or contract. Delivery dates are estimates; where a delay is caused by events
          outside our reasonable control, the delivery period is extended accordingly.
        </p>
      </div>

      <div>
        <h2>7. Warranty</h2>
        <p>
          Warranty coverage, duration and claim procedures are those stated in the product
          documentation or the sales contract for the relevant product. Warranties do not cover
          damage caused by improper installation, misuse, unauthorised modification, or failure to
          follow the supplied operating and maintenance instructions.
        </p>
      </div>

      <div>
        <h2>8. Limitation of liability</h2>
        <p>
          To the maximum extent permitted by applicable law, we are not liable for indirect,
          incidental, special or consequential losses, including loss of profit, loss of production or
          loss of business opportunity, arising from the use of this website or from products supplied
          by us. Nothing in these terms excludes liability that cannot lawfully be excluded.
        </p>
      </div>

      <div>
        <h2>9. Intellectual property</h2>
        <p>
          All content on this website, including text, images, graphics, layouts, product
          documentation and trademarks, is owned by or licensed to us and is protected by applicable
          intellectual property laws. You may not reproduce, distribute or create derivative works
          from it without our prior written permission, except for normal browsing and reasonable
          internal business reference.
        </p>
      </div>

      <div>
        <h2>10. Third-party links</h2>
        <p>
          This website may contain links to third-party websites. We do not control those sites and
          are not responsible for their content, products, services or privacy practices.
        </p>
      </div>

      <div>
        <h2>11. Governing law and disputes</h2>
        <p>
          These terms are governed by the laws applicable at our place of business, unless a signed
          sales contract states otherwise. Disputes relating to a sale are resolved in accordance with
          the dispute-resolution provisions of the applicable sales contract; disputes relating solely
          to use of this website may be brought before the competent courts at our place of business.
        </p>
      </div>

      <div>
        <h2>12. Changes to these terms</h2>
        <p>
          We may update these terms from time to time. The date at the top of this page shows when
          they were last revised. Continued use of the website after a change means you accept the
          updated terms.
        </p>
      </div>

      <div>
        <h2>13. Contact</h2>
        <p>
          Questions about these terms can be sent to{" "}
          <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a> or by post to{" "}
          {companyInfo.address}.
        </p>
      </div>
    </LegalPageShell>
  );
}
