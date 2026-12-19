import Link from "next/link";
import { readFileSync } from "fs";
import fspath from "path";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

function getReflections() {
  return JSON.parse(readFileSync(fspath.join(process.cwd(), "content", "reflections.json"), "utf-8"));
}

export function generateStaticParams() {
  const { posts } = getReflections();
  if (posts.length === 0) return [{ id: "_placeholder" }];
  return posts.map((p: { id: string }) => ({ id: p.id }));
}

export default async function ReflectionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { posts } = getReflections();
  const post = posts.find((p: { id: string }) => p.id === id);

  if (!post) notFound();

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <Link href="/reflections" className={buttonVariants({ variant: "ghost", size: "sm" }) + " mb-8 -ml-2"}>
        &larr; 목록으로
      </Link>

      <div className="flex items-center gap-3 mb-4">
        <Badge variant="secondary" className="text-xs font-normal">{post.category}</Badge>
        <span className="text-xs text-muted-foreground">{post.date}</span>
      </div>

      <h1 className="font-serif text-3xl font-light mb-2">{post.title}</h1>
      <p className="text-sm text-muted-foreground mb-8">{post.author}</p>

      <Separator className="mb-8" />

      <div className="text-[15px] leading-[1.9] text-muted-foreground">
        {post.content.split("\n").map((line: string, i: number) => (
          <p key={i} className="mb-4">{line || <br />}</p>
        ))}
      </div>
    </div>
  );
}
