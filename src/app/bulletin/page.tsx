import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BlockRenderer, BulletinFooterSection } from "@/components/BulletinRenderer";
import { getBulletins, getSiteData } from "@/lib/data";
import type { ContentBlock } from "@/lib/notion";

export const metadata = { title: "주보 | 나목교회" };

type Bulletin = {
  id: string;
  date: string;
  title: string;
  blocks: ContentBlock[];
};

export default async function BulletinPage() {
  const site = getSiteData();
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
            <BulletinFooterSection footer={site.bulletinFooter} />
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
