import { readFileSync } from "fs";
import path from "path";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

function getBulletins() {
  return JSON.parse(readFileSync(path.join(process.cwd(), "content", "bulletins.json"), "utf-8"));
}

export const metadata = { title: "주보 | 나목교회" };

export default function BulletinPage() {
  const { bulletins } = getBulletins();

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="font-serif text-3xl font-light tracking-wide mb-10">주보</h1>

      <div className="space-y-8">
        {bulletins.map(
          (bulletin: {
            id: string;
            date: string;
            title: string;
            worship: Record<string, string>;
            announcements: string[];
            prayerRequests: string[];
          }) => (
            <Card key={bulletin.id}>
              <CardHeader className="text-center pb-4">
                <p className="text-sm text-muted-foreground">{bulletin.date}</p>
                <h2 className="font-serif text-2xl font-light">{bulletin.title}</h2>
                <p className="text-sm text-muted-foreground">나목교회 주일예배</p>
              </CardHeader>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2">
                <CardContent className="pt-6 md:border-r">
                  <h3 className="font-medium text-sm mb-5 text-center">예배 순서</h3>
                  <div className="space-y-2.5 text-sm">
                    {Object.entries(bulletin.worship).map(([key, value]) => {
                      const labels: Record<string, string> = {
                        prelude: "전주", call: "예배의 부름", hymn1: "찬송",
                        prayer: "기도", scripture: "성경봉독", sermon: "설교",
                        sermonBy: "설교자", hymn2: "찬송", offering: "봉헌",
                        announcements: "광고", benediction: "축도", postlude: "후주",
                      };
                      return (
                        <div key={key} className="flex justify-between items-center py-1 border-b border-dashed border-border/50">
                          <span className="text-muted-foreground">{labels[key] || key}</span>
                          <span className="text-right max-w-[60%]">{value}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>

                <CardContent className="pt-6 space-y-6">
                  <div>
                    <h3 className="font-medium text-sm mb-4">교회 소식</h3>
                    <ul className="space-y-2">
                      {bulletin.announcements.map((a: string, i: number) => (
                        <li key={i} className="text-sm text-muted-foreground pl-4 relative before:content-['·'] before:absolute before:left-0 before:text-foreground">
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-medium text-sm mb-4">기도제목</h3>
                    <ul className="space-y-2">
                      {bulletin.prayerRequests.map((p: string, i: number) => (
                        <li key={i} className="text-sm text-muted-foreground pl-4 relative before:content-['·'] before:absolute before:left-0 before:text-foreground">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </div>
            </Card>
          ),
        )}
      </div>
    </div>
  );
}
