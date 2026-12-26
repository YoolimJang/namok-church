import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { BlockRenderer, BulletinFooterSection } from "@/components/BulletinRenderer";
import { getBulletins, getSiteData } from "@/lib/data";

export async function generateStaticParams() {
  const { bulletins } = await getBulletins();
  if (bulletins.length === 0) return [{ id: "_placeholder" }];
  return bulletins.map((b: { id: string }) => ({ id: b.id }));
}

export default async function BulletinDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const site = getSiteData();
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
          <BulletinFooterSection footer={site.bulletinFooter} />
        </CardContent>
      </Card>
    </div>
  );
}
