"use client";

import { useCallback } from "react";
import { useGetAllQuestions } from "../../hooks/useGetAllQuestions";
import { useUser } from "../../hooks/useUser";
import { Technology } from "../../lib/technologies";
import { FilterableQuestionsList } from "../FilterableQuestionsList/FilterableQuestionsList";
import { Level } from "../QuestionItem/QuestionLevel";
import { UserQuestionsList } from "./UserQuestionsList";

type UserQuestionsProps = Readonly<{
	page: number;
	technology: Technology | null;
	levels: Level[] | null;
}>;

export const UserQuestions = ({ page, technology, levels }: UserQuestionsProps) => {
	const { userData } = useUser();
	const { isSuccess, data, refetch } = useGetAllQuestions({
		page,
		technology,
		levels,
		userId: userData?._user.id,
	});

	const refetchQuestions = useCallback(() => {
		void refetch();
	}, [refetch]);

	return (
		<FilterableQuestionsList
			page={page}
			total={data?.total || 0}
			getHref={(page) => `/user/questions/${page}`}
			data={{ technology, levels }}
		>
			{isSuccess && data.questions.length > 0 ? (
				<UserQuestionsList questions={data.questions} refetchQuestions={refetchQuestions} />
			) : (
				<p className="mt-10 text-2xl font-bold uppercase text-primary dark:text-neutral-200">
					Nie dodano żadnego pytania
				</p>
			)}
		</FilterableQuestionsList>
	);
};
