import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { QuestionsPageContent } from "../../../../../components/QuestionsPageContent/QuestionsPageContent";
import { questionsListTag } from "../../../../../lib/cacheTags";
import { PAGE_SIZE } from "../../../../../lib/constants";
import { createMetadata } from "../../../../../lib/metadata";
import { DEFAULT_SORT_BY } from "../../../../../lib/order";
import { serializeQuestionToMarkdown } from "../../../../../lib/question";
import {
	technologiesLabels,
	technologiesLongLabels,
	validateTechnology,
} from "../../../../../lib/technologies";
import { getAllQuestions } from "../../../../../services/questions.service";
import { Params } from "../../../../../types";

type QuestionsPageProps = Readonly<{
	params: Params<"technology" | "page">;
}>;

// The API expires this page on every change, the timer is only a safety net
export const revalidate = 3600;

// Render nothing during the build, cache every page on its first visit
export const generateStaticParams = () => [];

export async function generateMetadata({ params }: QuestionsPageProps): Promise<Metadata> {
	const { technology } = await params;

	if (!validateTechnology(technology)) {
		return createMetadata();
	}

	const label = technologiesLabels[technology];
	const longLabel = technologiesLongLabels[technology];

	return createMetadata({ title: `Pytania ${longLabel ? `${longLabel} (${label})` : label}` });
}

export default async function QuestionsPage({ params }: QuestionsPageProps) {
	const { technology, page: pageParam } = await params;
	const page = Number.parseInt(pageParam);

	if (!validateTechnology(technology) || Number.isNaN(page)) {
		return redirect("/");
	}

	const {
		data: { data, meta },
	} = await getAllQuestions(
		{
			category: technology,
			limit: PAGE_SIZE,
			offset: (page - 1) * PAGE_SIZE,
			...DEFAULT_SORT_BY,
		},
		{ next: { tags: [questionsListTag], revalidate } },
	);

	const questions = await Promise.all(data.map(serializeQuestionToMarkdown));

	return (
		<QuestionsPageContent
			technology={technology}
			page={page}
			questions={questions}
			total={meta.total}
		/>
	);
}
