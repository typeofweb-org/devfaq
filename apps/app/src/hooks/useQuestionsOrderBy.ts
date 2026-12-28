import { useQueryParams } from "../providers/QueryParamsProvider";
import { parseQuerySortBy, DEFAULT_SORT_BY_QUERY } from "../lib/order";
import { useDefaultQuestionsPathname } from "./useDefaultQuestionsPathname";
import { useDevFAQRouter } from "./useDevFAQRouter";

export const useQuestionsOrderBy = () => {
	const searchParams = useQueryParams();
	const { mergeQueryParams } = useDevFAQRouter();
	const { defaultPathname } = useDefaultQuestionsPathname();

	const sortBy = searchParams.get("sortBy") || DEFAULT_SORT_BY_QUERY;

	const setSortByFromString = (sortBy: string) => {
		if (parseQuerySortBy(sortBy)) {
			mergeQueryParams({ sortBy }, defaultPathname);
		}
	};

	return { sortBy, setSortByFromString };
};
