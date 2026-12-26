import { Separator } from "@/components/ui/separator";
import type { ContentBlock, TextPart } from "@/lib/notion";

type BulletinFooter = {
  items: string[];
  offering?: string;
};

export function WorshipLine({ parts }: { parts: TextPart[] }) {
  if (parts.length === 0) return null;

  const boldParts = parts.filter((p) => p.bold);
  const plainParts = parts.filter((p) => !p.bold);
  const fullText = parts.map((p) => p.text).join("").trim();
  // When no bold parts, use full text for splitting; otherwise use plain text
  const plainText = boldParts.length > 0
    ? plainParts.map((p) => p.text).join("").trim()
    : fullText;
  const label = boldParts.map((p) => p.text).join("").trim();

  // Known standalone roles (when plain text is ONLY the role, no content)
  const knownRoles = ["다 같이", "다 함께", "인도자", "집례자", "침묵하며", "어린이"];
  let content = plainText;
  let role = "";

  // 1. Try splitting by double-space
  const segments = plainText.split(/\s{2,}/);
  if (segments.length >= 2) {
    const last = segments[segments.length - 1].trim();
    if (last) {
      role = last;
      content = segments.slice(0, -1).join("  ").trim();
    }
  }

  // 2. Try splitting by em dash " — " (used for reader/preacher names)
  if (!role && content.includes(" — ")) {
    const dashIdx = content.lastIndexOf(" — ");
    role = content.slice(dashIdx + 3).trim();
    content = content.slice(0, dashIdx).trim();
  }

  // 3. If single segment matches a known role, treat entire text as role
  if (!role && knownRoles.includes(plainText)) {
    role = plainText;
    content = "";
  }

  if (!label && !content && !role) return null;

  return (
    <div className="flex items-baseline gap-2 py-2 text-sm border-b border-dashed border-border/40 last:border-0">
      <span className="text-muted-foreground/40 shrink-0">·</span>
      {label && <span className="font-medium shrink-0">{label}</span>}
      {content && <span className="text-muted-foreground">{content}</span>}
      {role && (
        <>
          <span className="flex-1 border-b border-dotted border-border/30 min-w-4 mx-1" />
          <span className="text-xs text-muted-foreground/60 shrink-0">{role}</span>
        </>
      )}
    </div>
  );
}

export function BulletinFooterSection({ footer }: { footer?: BulletinFooter }) {
  if (!footer || (footer.items.length === 0 && !footer.offering)) return null;
  return (
    <div className="mt-8 pt-4 border-t border-border/30 space-y-1">
      {footer.items.map((item, i) => {
        const instaMatch = item.match(/@([\w.]+)/);
        if (instaMatch) {
          const handle = instaMatch[1];
          const before = item.slice(0, instaMatch.index);
          const after = item.slice(instaMatch.index! + instaMatch[0].length);
          return (
            <p key={i} className="text-xs text-muted-foreground/60 leading-relaxed">
              * {before}
              <a href={`https://instagram.com/${handle}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground transition-colors">@{handle}</a>
              {after}
            </p>
          );
        }
        return (
          <p key={i} className="text-xs text-muted-foreground/60 leading-relaxed">
            * {item}
          </p>
        );
      })}
      {footer.offering && (
        <p className="text-xs text-muted-foreground/60 leading-relaxed pt-2">
          # {footer.offering}
        </p>
      )}
    </div>
  );
}

export function BlockRenderer({ blocks }: { blocks: ContentBlock[] }) {
  let listCounter = 0;
  return (
    <div>
      {blocks.map((block, i) => {
        if (block.type !== "numbered_list_item") listCounter = 0;

        switch (block.type) {
          case "heading_2":
            return (
              <h3 key={i} className="font-serif text-sm pt-8 pb-3 first:pt-0 tracking-wide">
                {block.text}
              </h3>
            );
          case "heading_3":
            return (
              <h4 key={i} className="font-medium text-sm text-muted-foreground pt-5 pb-2">
                {block.text}
              </h4>
            );
          case "paragraph": {
            const hasBold = block.parts.some((p) => p.bold);
            const hasDoubleSpace = block.text.includes("  ");
            if (hasBold || hasDoubleSpace) {
              return <WorshipLine key={i} parts={block.parts} />;
            }
            return (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed py-1.5">
                {block.text}
              </p>
            );
          }
          case "numbered_list_item": {
            listCounter++;
            return (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed pl-7 relative py-1">
                <span className="absolute left-0 text-muted-foreground/70 w-6 text-right">{listCounter}.</span>
                {block.text}
              </p>
            );
          }
          case "bulleted_list_item":
            return (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed pl-4 relative before:content-['·'] before:absolute before:left-0 py-1">
                {block.text}
              </p>
            );
          case "divider":
            return <Separator key={i} className="my-5" />;
          default:
            if (!block.text) return null;
            return (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed py-1.5">
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}
