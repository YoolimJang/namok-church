import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getReflections } from "@/lib/data";

export async function generateStaticParams() {
  const { posts } = await getReflections();
  if (posts.length === 0) return [{ id: "_placeholder" }];
  return posts.map((p: { id: string }) => ({ id: p.id }));
}

export default async function ReflectionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { posts } = await getReflections();
  const post = posts.find((p: { id: string }) => p.id === id);

  if (!post) notFound();

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <Link href="/reflections" className={buttonVariants({ variant: "ghost", size: "sm" }) + " mb-8 -ml-2"}>
        &larr; 목록으로
      </Link>

      <span className="text-xs text-muted-foreground">{post.date}</span>
      <h1 className="font-serif text-3xl font-light mb-8 mt-2">{post.title}</h1>

      <Separator className="mb-8" />

      <div className="text-[15px] leading-[1.9] text-muted-foreground">
        {post.content.split("\n").map((line: string, i: number) => (
          <p key={i} className="mb-4">{line || <br />}</p>
        ))}
      </div>
    </div>
  );
}
