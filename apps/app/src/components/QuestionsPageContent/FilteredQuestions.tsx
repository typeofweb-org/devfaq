"use client";

import { useGetAllQuestions } from "../../hooks/useGetAllQuestions";
import { Error } from "../Error";
import { Loading } from "../Loading";
import { QuestionsPageView } from "./QuestionsPageView";
import type { QuestionsPageViewProps } from "./QuestionsPageView";

type FilteredQuestionsProps = Omit<QuestionsPageViewProps, "questions" | "total">;

export const FilteredQuestions = (props: FilteredQuestionsProps) => {
	const { data, isError } = useGetAllQuestions(props);

	if (isError) {
		return <Error visible />;
	}

	if (!data) {
		return <Loading label="ładowanie pytań" type="article" withFilters />;
	}

	return <QuestionsPageView {...props} questions={data.questions} total={data.total} />;
};
