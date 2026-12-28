"use client";

import dynamic from "next/dynamic";
import { parseQueryLevels } from "../../lib/level";
import { DEFAULT_SORT_BY, DEFAULT_SORT_BY_QUERY, parseQuerySortBy } from "../../lib/order";
import { useQueryParams } from "../../providers/QueryParamsProvider";
import { Loading } from "../Loading";
import { QuestionsPageView } from "./QuestionsPageView";
import type { QuestionsPageViewProps } from "./QuestionsPageView";

const FilteredQuestions = dynamic(
	() => import("./FilteredQuestions").then((mod) => mod.FilteredQuestions),
	{ ssr: false, loading: () => <Loading label="ładowanie pytań" type="article" withFilters /> },
);

type QuestionsPageContentProps = Omit<QuestionsPageViewProps, "levels" | "sortBy">;

/** The unfiltered list comes from the cached page, filtered ones are fetched by the browser. */
export const QuestionsPageContent = (props: QuestionsPageContentProps) => {
	const queryParams = useQueryParams();
	const levels = parseQueryLevels(queryParams.get("level"));
	const sortByQuery = queryParams.get("sortBy");
	const sortBy = parseQuerySortBy(sortByQuery) || DEFAULT_SORT_BY;

	if (levels || (sortByQuery !== DEFAULT_SORT_BY_QUERY && sortBy !== DEFAULT_SORT_BY)) {
		return (
			<FilteredQuestions
				technology={props.technology}
				page={props.page}
				levels={levels}
				sortBy={sortBy}
			/>
		);
	}

	return <QuestionsPageView {...props} levels={null} sortBy={DEFAULT_SORT_BY} />;
};
