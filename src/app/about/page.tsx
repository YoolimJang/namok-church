import { readFileSync } from "fs";
import path from "path";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

function getSiteData() {
  return JSON.parse(readFileSync(path.join(process.cwd(), "content", "site.json"), "utf-8"));
}

export const metadata = { title: "지향 | 나목교회" };

export default function AboutPage() {
  const { about } = getSiteData();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-serif text-3xl font-light tracking-wide mb-10">{about.title}</h1>

      {about.content && (
        <div className="text-[15px] leading-[1.9] text-muted-foreground max-w-2xl mb-16">
          {about.content.split("\n").map((line: string, i: number) => (
            <p key={i} className="mb-4">{line || <br />}</p>
          ))}
        </div>
      )}

      {about.values.length > 0 && (
        <>
          <Separator className="mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.values.map((v: { title: string; description: string }, i: number) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <h3 className="font-medium text-sm mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
