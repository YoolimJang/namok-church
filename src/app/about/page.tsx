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
        <div className="space-y-10">
          {about.values.map((v: { title: string; description: string }, i: number) => (
            <div key={i}>
              <h3 className="font-serif text-lg mb-3">{v.title}</h3>
              <p className="text-[15px] text-muted-foreground leading-[1.9]">{v.description}</p>
              {i < about.values.length - 1 && <Separator className="mt-10" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
