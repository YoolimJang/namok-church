import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getBulletins } from "@/lib/data";
import type { ContentBlock, TextPart } from "@/lib/notion";

export const metadata = { title: "주보 | 나목교회" };

function WorshipLine({ parts }: { parts: TextPart[] }) {
  if (parts.length === 0) return null;

  const boldParts = parts.filter((p) => p.bold);
  const plainParts = parts.filter((p) => !p.bold);
  const plainText = plainParts.map((p) => p.text).join("").trim();
  const label = boldParts.map((p) => p.text).join("").trim();

  // Split plain text: last segment after double space is often the "who" (다 같이, 인도자, etc.)
  const segments = plainText.split(/\s{2,}/);
  const knownRoles = ["다 같이", "다 함께", "인도자", "집례자", "침묵하며"];
  let content = plainText;
  let role = "";
  if (segments.length >= 2) {
    const last = segments[segments.length - 1].trim();
    if (knownRoles.includes(last)) {
      role = last;
      content = segments.slice(0, -1).join("  ").trim();
    }
  }

  if (!label && !content && !role) return null;

  return (
    <div className="flex items-baseline gap-2 py-1.5 text-sm border-b border-dashed border-border/40 last:border-0">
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

function BlockRenderer({ blocks }: { blocks: ContentBlock[] }) {
  let listCounter = 0;
  return (
    <div>
      {blocks.map((block, i) => {
        if (block.type !== "numbered_list_item") listCounter = 0;

        switch (block.type) {
          case "heading_2":
            return (
              <h3 key={i} className="font-medium text-sm pt-6 pb-2 first:pt-0 tracking-wide">
                {block.text}
              </h3>
            );
          case "heading_3":
            return (
              <h4 key={i} className="font-medium text-sm text-muted-foreground pt-4 pb-1">
                {block.text}
              </h4>
            );
          case "paragraph": {
            // If it has bold parts, render as worship line with dot + role
            const hasBold = block.parts.some((p) => p.bold);
            if (hasBold) {
              return <WorshipLine key={i} parts={block.parts} />;
            }
            // Plain paragraph (notes, etc.)
            return (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed py-1">
                {block.text}
              </p>
            );
          }
          case "numbered_list_item": {
            listCounter++;
            return (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed pl-7 relative py-0.5">
                <span className="absolute left-0 text-muted-foreground/70 w-6 text-right">{listCounter}.</span>
                {block.text}
              </p>
            );
          }
          case "bulleted_list_item":
            return (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed pl-4 relative before:content-['·'] before:absolute before:left-0 py-0.5">
                {block.text}
              </p>
            );
          case "divider":
            return <Separator key={i} className="my-4" />;
          default:
            if (!block.text) return null;
            return (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed py-1">
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}

type Bulletin = {
  id: string;
  date: string;
  title: string;
  blocks: ContentBlock[];
};

export default async function BulletinPage() {
  const { bulletins } = await getBulletins();
  const latest = bulletins[0];
  const past = bulletins.slice(1);

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="font-serif text-3xl font-light tracking-wide mb-10">주보</h1>

      {/* Latest bulletin - full content */}
      {latest && (
        <Card className="mb-12">
          <CardHeader className="text-center pb-4">
            <p className="text-sm text-muted-foreground">{latest.date}</p>
            <h2 className="font-serif text-2xl font-light">{latest.title}</h2>
            <p className="text-sm text-muted-foreground">나목교회 주일예배</p>
          </CardHeader>

          <Separator />

          <CardContent className="pt-6">
            <BlockRenderer blocks={latest.blocks} />
          </CardContent>
        </Card>
      )}

      {/* Past bulletins list */}
      {past.length > 0 && (
        <div>
          <h2 className="font-serif text-lg font-light tracking-wide mb-4">지난 주보</h2>
          <div className="space-y-2">
            {past.map((bulletin: Bulletin) => (
              <Link key={bulletin.id} href={`/bulletin/${bulletin.id}`}>
                <div className="flex items-center justify-between py-3 px-4 rounded-md hover:bg-muted/50 transition-colors border border-transparent hover:border-border">
                  <div>
                    <p className="text-sm font-medium">{bulletin.title}</p>
                    <p className="text-xs text-muted-foreground">{bulletin.date}</p>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
