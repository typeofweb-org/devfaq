"use client";

import { memo } from "react";
import { AdminQuestion } from "../../types";
import { QuestionItem } from "../QuestionItem/QuestionItem";
import { QuestionLevel } from "../QuestionItem/QuestionLevel";
import { QuestionTechnology } from "../QuestionItem/QuestionTechnology";
import { UserQuestionLeftSection } from "./UserQuestionLeftSection";

type UserQuestionsListProps = Readonly<{
	questions: AdminQuestion[];
	refetchQuestions: () => void;
}>;

export const UserQuestionsList = memo(({ questions, refetchQuestions }: UserQuestionsListProps) => {
	return (
		<ul className="w-full space-y-5">
			{questions.map((question) => (
				<li key={question.id}>
					<QuestionItem
						level={question._levelId}
						technology={question._categoryId}
						leftSection={
							<UserQuestionLeftSection question={question} refetchQuestions={refetchQuestions} />
						}
						rightSection={
							<div className="flex flex-col items-center">
								<QuestionTechnology technology={question._categoryId} />
								<QuestionLevel level={question._levelId} />
							</div>
						}
						{...question}
					/>
				</li>
			))}
		</ul>
	);
});

UserQuestionsList.displayName = "UserQuestionsList";
