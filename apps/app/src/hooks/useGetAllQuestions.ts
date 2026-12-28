import { useQuery } from "@tanstack/react-query";
import { PAGE_SIZE } from "../lib/constants";
import { Level } from "../lib/level";
import type { SortBy } from "../lib/order";
import { QuestionStatus, serializeQuestionToMarkdown } from "../lib/question";
import { Technology } from "../lib/technologies";
import { getAllQuestions } from "../services/questions.service";

export const useGetAllQuestions = ({
	page,
	technology,
	levels,
	sortBy,
	status,
	userId,
}: {
	page: number;
	technology: Technology | null;
	levels: Level[] | null;
	sortBy?: SortBy;
	status?: QuestionStatus;
	userId?: number;
}) => {
	const query = useQuery({
		queryKey: ["questions", { page, technology, levels, sortBy, status, userId }],
		queryFn: async () => {
			const {
				data: { data, meta },
			} = await getAllQuestions({
				limit: PAGE_SIZE,
				offset: (page - 1) * PAGE_SIZE,
				...(technology && { category: technology }),
				...(levels && { level: levels.join(",") }),
				...sortBy,
				status,
				userId,
			});

			return {
				questions: await Promise.all(data.map(serializeQuestionToMarkdown)),
				total: meta.total,
			};
		},
		keepPreviousData: true,
	});

	return query;
};
