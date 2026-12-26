import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getBulletins } from "@/lib/data";
import type { ContentBlock } from "@/lib/notion";

export const metadata = { title: "주보 | 나목교회" };

function BlockRenderer({ blocks }: { blocks: ContentBlock[] }) {
  let listCounter = 0;
  return (
    <div className="space-y-1">
      {blocks.map((block, i) => {
        if (block.type !== "numbered_list_item") listCounter = 0;

        switch (block.type) {
          case "heading_2":
            return (
              <h3 key={i} className="font-medium text-sm pt-5 pb-2 first:pt-0">
                {block.text}
              </h3>
            );
          case "heading_3":
            return (
              <h4 key={i} className="font-medium text-sm text-muted-foreground pt-3 pb-1">
                {block.text}
              </h4>
            );
          case "numbered_list_item": {
            listCounter++;
            return (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed pl-6 relative">
                <span className="absolute left-0 text-muted-foreground/70">{listCounter}.</span>
                {block.text}
              </p>
            );
          }
          case "bulleted_list_item":
            return (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed pl-4 relative before:content-['·'] before:absolute before:left-0">
                {block.text}
              </p>
            );
          case "divider":
            return <Separator key={i} className="my-4" />;
          default:
            if (!block.text) return null;
            return (
              <p key={i} className="text-sm text-muted-foreground leading-relaxed">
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

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="font-serif text-3xl font-light tracking-wide mb-10">주보</h1>

      <div className="space-y-10">
        {bulletins.map((bulletin: Bulletin) => (
          <Card key={bulletin.id}>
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
        ))}
      </div>
    </div>
  );
}
