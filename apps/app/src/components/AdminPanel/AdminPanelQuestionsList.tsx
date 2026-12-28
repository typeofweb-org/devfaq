import { memo } from "react";
import { QuestionItem } from "../QuestionItem/QuestionItem";
import type { AdminQuestion } from "../../types";
import { QuestionTechnology } from "../QuestionItem/QuestionTechnology";
import { QuestionLevel } from "../QuestionItem/QuestionLevel";
import { AdminPanelQuestionLeftSection } from "./AdminPanelQuestionLeftSection";

type AdminPanelQuestionsListProps = Readonly<{
	questions: AdminQuestion[];
	refetchQuestions: () => void;
}>;

export const AdminPanelQuestionsList = memo(
	({ questions, refetchQuestions }: AdminPanelQuestionsListProps) => {
		return (
			<ul className="w-full space-y-5">
				{questions.map((question) => (
					<li key={question.id}>
						<QuestionItem
							level={question._levelId}
							technology={question._categoryId}
							leftSection={
								<AdminPanelQuestionLeftSection
									question={question}
									refetchQuestions={refetchQuestions}
								/>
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
	},
);

AdminPanelQuestionsList.displayName = "AdminPanelQuestionsList";
