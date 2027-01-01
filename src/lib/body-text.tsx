import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

/**
 * Editorial internal links are stored in the localized copy as literal
 * `<Link href="/products/<slug>">anchor text</Link>` tags inside `desc` and
 * `integrationNotes`. These helpers split those tags out so the product detail
 * page renders real locale-prefixed links, while listing cards, search and
 * structured data show plain text only (never raw tag markup, never nested
 * anchors inside a card link).
 */

const LINK_TAG = /<Link href="\/products\/[^"]+">[^<]*<\/Link>/g;

/** Remove editorial `<Link>` tags from a paragraph, keeping the anchor text. */
export function stripBodyLinks(text: string): string {
  return text.replace(LINK_TAG, "");
}

/** Render a paragraph with its editorial `<Link>` tags as real links. */
export function renderBodyText(text: string): ReactNode[] {
  const parts = text.split(/(<Link href="\/products\/[^"]+">[^<]*<\/Link>)/);
  const out: ReactNode[] = [];
  let key = 0;
  for (const part of parts) {
    if (!part) continue;
    const m = part.match(/^<Link href="\/products\/([^"]+)">([^<]*)<\/Link>$/);
    if (m) {
      out.push(
        <Link
          key={`body-link-${key++}`}
          href={`/products/${m[1]}`}
          className="text-[#F59E0B] underline underline-offset-2 hover:text-[#FFB347]"
        >
          {m[2]}
        </Link>
      );
    } else {
      out.push(part);
    }
  }
  return out;
}
