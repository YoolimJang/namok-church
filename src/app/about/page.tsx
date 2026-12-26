import { Separator } from "@/components/ui/separator";
import { getSiteData } from "@/lib/data";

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
          {about.values.map((v: { title: string; description: string }, i: number) => {
            const icons = [
              <svg key="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0 mt-0.5"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
              <svg key="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0 mt-0.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>,
              <svg key="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0 mt-0.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>,
            ];
            return (
            <div key={i}>
              <h3 className="font-serif text-lg mb-3 flex items-center gap-2">{icons[i % icons.length]} {v.title}</h3>
              <p className="text-[15px] text-muted-foreground leading-[1.9]">{v.description}</p>
              {i < about.values.length - 1 && <Separator className="mt-10" />}
            </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
