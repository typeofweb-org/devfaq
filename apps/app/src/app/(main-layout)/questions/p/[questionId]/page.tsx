import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { QuestionAnswers } from "../../../../../components/QuestionAnswers/QuestionAnswers";
import { SingleQuestion } from "../../../../../components/SingleQuestion";
import { questionTag } from "../../../../../lib/cacheTags";
import { serializeSource, stripMarkdown } from "../../../../../lib/markdown";
import { createMetadata } from "../../../../../lib/metadata";
import { serializeQuestionToMarkdown } from "../../../../../lib/question";
import { isFlagEnabled } from "../../../../../services/flagsmith.service";
import { getQuestionAnswers, getQuestionById } from "../../../../../services/questions.service";
import { Params } from "../../../../../types";

type SingleQuestionPageProps = Readonly<{
	params: Params<"questionId">;
}>;

// The API expires this page on every change, the timer is only a safety net
export const revalidate = 86400;

// Render nothing during the build, cache every page on its first visit
export const generateStaticParams = () => [];

const getCacheOptions = (id: number) => ({ next: { tags: [questionTag(id)], revalidate } });

const getQuestion = async (id: number) => {
	try {
		const { data } = await getQuestionById({ id }, getCacheOptions(id));
		return data.data;
	} catch (err) {
		if (err instanceof getQuestionById.Error && err.status === 404) {
			return notFound();
		}
		throw err;
	}
};

export async function generateMetadata({ params }: SingleQuestionPageProps): Promise<Metadata> {
	const questionId = Number.parseInt((await params).questionId);

	if (Number.isNaN(questionId)) {
		return createMetadata();
	}

	const { question } = await getQuestion(questionId);

	return createMetadata({
		title: await stripMarkdown(question, { stripCode: true }),
		description: await stripMarkdown(question, { stripCode: false }),
	});
}

export default async function SingleQuestionPage({ params }: SingleQuestionPageProps) {
	const questionId = Number.parseInt((await params).questionId);

	if (Number.isNaN(questionId)) {
		return redirect("/");
	}

	const [questionData, answersData, questionAnswersEnabled] = await Promise.all([
		getQuestion(questionId),
		getQuestionAnswers({ id: questionId }, getCacheOptions(questionId)),
		isFlagEnabled("question_answers"),
	]);

	const question = await serializeQuestionToMarkdown(questionData);

	if (!questionAnswersEnabled) {
		return <SingleQuestion question={question} />;
	}

	const answers = await Promise.all(
		answersData.data.data.map(async (answer) => {
			const mdxContent = await serializeSource(answer.content);
			return { mdxContent, ...answer };
		}),
	);

	return (
		<>
			<SingleQuestion question={question} />
			<QuestionAnswers questionId={questionId} answers={answers} />
		</>
	);
}
