import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QuizClient from "@/components/QuizClient";
import { getTest, tests } from "@/lib/tests";

export function generateStaticParams() {
  return tests.map((test) => ({ slug: test.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const test = getTest(slug);
  if (!test) return { title: "테스트를 찾을 수 없습니다" };
  return {
    title: test.title,
    description: test.description,
    openGraph: { title: `${test.title} | 테스트연구소`, description: test.subtitle, type: "article" }
  };
}

export default async function QuizPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const test = getTest(slug);
  if (!test) notFound();
  return <QuizClient test={test} />;
}
