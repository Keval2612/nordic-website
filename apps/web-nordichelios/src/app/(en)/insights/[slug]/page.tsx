import { notFound } from "next/navigation";
import { ArticlePage, articleMetadata } from "@/components/pages/insights-pages";
import { postBySlug, posts } from "@/lib/content/insights";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug.en }));
}

export async function generateMetadata({ params }: Props) {
  const post = postBySlug((await params).slug, "en");
  return post ? articleMetadata(post, "en") : {};
}

export default async function Page({ params }: Props) {
  const post = postBySlug((await params).slug, "en");
  if (!post) notFound();
  return <ArticlePage post={post} locale="en" />;
}
