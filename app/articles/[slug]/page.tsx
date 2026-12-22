import { notFound } from "next/navigation";
import ArticleReader from "../../components/ArticleReader";
import { articles, getArticle } from "../../data/articles";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.id }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  return <ArticleReader article={article}/>;
}
