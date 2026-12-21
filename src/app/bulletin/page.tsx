import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getBulletins } from "@/lib/data";

export const metadata = { title: "주보 | 나목교회" };

type Bulletin = {
  id: string;
  date: string;
  title: string;
  sermon: string;
  preacher: string;
  readings: { psalm: string; oldTestament: string; epistle: string; gospel: string };
  hymns: string;
  announcements: string[];
  prayerRequests: string[];
};

export default async function BulletinPage() {
  const { bulletins } = await getBulletins();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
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

            <CardContent className="pt-6 space-y-6">
              {/* 말씀 */}
              <div>
                <h3 className="font-medium text-sm mb-4">말씀</h3>
                <div className="flex justify-between items-center py-2 border-b border-dashed border-border/50">
                  <span className="text-sm text-muted-foreground">설교</span>
                  <span className="text-sm text-right">{bulletin.sermon} — {bulletin.preacher}</span>
                </div>
              </div>

              {/* 성서일과 */}
              <div>
                <h3 className="font-medium text-sm mb-4">성서일과</h3>
                <div className="space-y-0">
                  {[
                    ["시편", bulletin.readings.psalm],
                    ["구약", bulletin.readings.oldTestament],
                    ["서신", bulletin.readings.epistle],
                    ["복음", bulletin.readings.gospel],
                  ]
                    .filter(([, v]) => v)
                    .map(([label, value]) => (
                      <div key={label} className="flex justify-between items-center py-2 border-b border-dashed border-border/50">
                        <span className="text-sm text-muted-foreground">{label}</span>
                        <span className="text-sm text-right">{value}</span>
                      </div>
                    ))}
                </div>
              </div>

              {/* 찬송 */}
              {bulletin.hymns && (
                <div>
                  <h3 className="font-medium text-sm mb-2">찬송</h3>
                  <p className="text-sm text-muted-foreground">{bulletin.hymns}</p>
                </div>
              )}

              <Separator />

              {/* 교회 소식 */}
              {bulletin.announcements.length > 0 && (
                <div>
                  <h3 className="font-medium text-sm mb-4">교회 소식</h3>
                  <ul className="space-y-2">
                    {bulletin.announcements.map((a: string, i: number) => (
                      <li key={i} className="text-sm text-muted-foreground leading-relaxed">
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 기도제목 */}
              {bulletin.prayerRequests.length > 0 && (
                <div>
                  <h3 className="font-medium text-sm mb-4">기도제목</h3>
                  <ul className="space-y-2">
                    {bulletin.prayerRequests.map((p: string, i: number) => (
                      <li key={i} className="text-sm text-muted-foreground leading-relaxed">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
