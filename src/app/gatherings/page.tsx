import { readFileSync } from "fs";
import path from "path";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function getSiteData() {
  return JSON.parse(readFileSync(path.join(process.cwd(), "content", "site.json"), "utf-8"));
}

export const metadata = { title: "모임안내 | 나목교회" };

export default function GatheringsPage() {
  const site = getSiteData();

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="font-serif text-3xl font-light tracking-wide mb-10">모임안내</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {site.gatherings.map((g: { name: string; time: string; location: string; description: string }, i: number) => (
          <Card key={i}>
            <CardHeader className="pb-3">
              <CardTitle className="font-serif text-lg font-normal">{g.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="flex items-center gap-2 font-medium">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                {g.time}
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z" />
                  <circle cx="12" cy="9" r="2" />
                </svg>
                {g.location}
              </p>
              <p className="text-muted-foreground pt-1">{g.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
