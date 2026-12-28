"use client";

import { useCallback } from "react";
import { useGetAllQuestions } from "../../hooks/useGetAllQuestions";
import { Level } from "../../lib/level";
import { QuestionStatus } from "../../lib/question";
import { Technology } from "../../lib/technologies";
import { FilterableQuestionsList } from "../FilterableQuestionsList/FilterableQuestionsList";
import { AdminPanelQuestionsList } from "./AdminPanelQuestionsList";

type AdminPanelProps = Readonly<{
	page: number;
	technology: Technology | null;
	levels: Level[] | null;
	status: QuestionStatus;
}>;

export const AdminPanel = ({ page, technology, levels, status }: AdminPanelProps) => {
	const { isSuccess, data, refetch } = useGetAllQuestions({
		page,
		status,
		technology,
		levels,
	});

	const refetchQuestions = useCallback(() => {
		void refetch();
	}, [refetch]);

	return (
		<FilterableQuestionsList
			page={page}
			total={data?.total || 0}
			getHref={(page) => `/admin/${status}/${page}`}
			data={{ status, technology, levels }}
		>
			{isSuccess && data.questions.length > 0 ? (
				<AdminPanelQuestionsList questions={data.questions} refetchQuestions={refetchQuestions} />
			) : (
				<p className="mt-10 text-2xl font-bold uppercase text-primary dark:text-neutral-200">
					{status === "accepted"
						? "Nie znaleziono żadnego pytania"
						: "Brak pytań do zaakceptowania"}
				</p>
			)}
		</FilterableQuestionsList>
	);
};
