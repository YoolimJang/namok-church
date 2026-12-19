import { readFileSync } from "fs";
import path from "path";
import { Card, CardContent } from "@/components/ui/card";

function getSiteData() {
  return JSON.parse(readFileSync(path.join(process.cwd(), "content", "site.json"), "utf-8"));
}

export const metadata = { title: "교역자 | 나목교회" };

export default function PastorsPage() {
  const site = getSiteData();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-serif text-3xl font-light tracking-wide mb-10">교역자</h1>

      <div className="space-y-8">
        {site.pastors.map((pastor: { name: string; title: string; bio: string; image: string }, i: number) => (
          <Card key={i}>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-36 h-44 bg-muted rounded-md flex items-center justify-center shrink-0">
                  {pastor.image ? (
                    <img src={pastor.image} alt={pastor.name} className="w-full h-full object-cover rounded-md" />
                  ) : (
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-muted-foreground/50">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 20c0-4 4-7 8-7s8 3 8 7" />
                    </svg>
                  )}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">{pastor.title}</p>
                  <h2 className="font-serif text-xl mb-4">{pastor.name}</h2>
                  <div className="text-sm text-muted-foreground leading-relaxed space-y-1">
                    {pastor.bio.split("\n").map((line: string, j: number) => (
                      <p key={j}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
