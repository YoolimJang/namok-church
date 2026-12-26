import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { getBulletins } from "@/lib/data";
import type { ContentBlock, TextPart } from "@/lib/notion";

export async function generateStaticParams() {
  const { bulletins } = await getBulletins();
  if (bulletins.length === 0) return [{ id: "_placeholder" }];
  return bulletins.map((b: { id: string }) => ({ id: b.id }));
}

function WorshipLine({ parts }: { parts: TextPart[] }) {
  if (parts.length === 0) return null;

  const boldParts = parts.filter((p) => p.bold);
  const plainParts = parts.filter((p) => !p.bold);
  const plainText = plainParts.map((p) => p.text).join("").trim();
  const label = boldParts.map((p) => p.text).join("").trim();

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
            const hasBold = block.parts.some((p) => p.bold);
            if (hasBold) {
              return <WorshipLine key={i} parts={block.parts} />;
            }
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

export default async function BulletinDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { bulletins } = await getBulletins();
  const bulletin = bulletins.find((b: { id: string }) => b.id === id);

  if (!bulletin) notFound();

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <Link href="/bulletin" className={buttonVariants({ variant: "ghost", size: "sm" }) + " mb-8 -ml-2"}>
        &larr; 주보 목록
      </Link>

      <Card>
        <CardHeader className="text-center pb-4">
          <p className="text-sm text-muted-foreground">{bulletin.date}</p>
          <h2 className="font-serif text-2xl font-light">{bulletin.title}</h2>
          <p className="text-sm text-muted-foreground">나목교회 주일예배</p>
        </CardHeader>

        <Separator />

        <CardContent className="pt-6">
          <BlockRenderer blocks={bulletin.blocks} />
        </CardContent>
      </Card>
    </div>
  );
}
