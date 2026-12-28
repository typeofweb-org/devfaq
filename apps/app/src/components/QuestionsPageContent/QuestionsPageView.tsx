import { PAGE_SIZE } from "../../lib/constants";
import type { Level } from "../../lib/level";
import type { SortBy } from "../../lib/order";
import type { Technology } from "../../lib/technologies";
import type { AdminQuestion } from "../../types";
import { QuestionsHeader } from "../QuestionsHeader";
import { QuestionsList } from "../QuestionsList/QuestionsList";
import { QuestionsPagination } from "../QuestionsPagination/QuestionsPagination";

export type QuestionsPageViewProps = Readonly<{
	technology: Technology;
	page: number;
	levels: Level[] | null;
	sortBy: SortBy;
	questions: AdminQuestion[];
	total: number;
}>;

export const QuestionsPageView = ({
	technology,
	page,
	levels,
	sortBy,
	questions,
	total,
}: QuestionsPageViewProps) => (
	<div className="flex flex-col gap-y-10">
		<QuestionsHeader technology={technology} total={total} />
		<QuestionsList
			questions={questions}
			questionFilter={{
				category: technology,
				limit: PAGE_SIZE,
				offset: (page - 1) * PAGE_SIZE,
				...sortBy,
				...(levels && { level: levels.join(",") }),
			}}
		/>
		<QuestionsPagination
			current={page}
			total={total}
			getHref={(page) => `/questions/${technology}/${page}`}
		/>
	</div>
);
