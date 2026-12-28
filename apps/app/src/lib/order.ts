import { QueryParam } from "../types";

const ordersBy = ["acceptedAt", "level", "votesCount"] as const;
const orders = ["asc", "desc"] as const;

export const DEFAULT_SORT_BY = { orderBy: "acceptedAt", order: "desc" } as const;
export const DEFAULT_SORT_BY_QUERY = `${DEFAULT_SORT_BY.orderBy}*${DEFAULT_SORT_BY.order}` as const;
export const sortByLabels: Record<`${OrderBy}*${Order}`, string> = {
	"acceptedAt*asc": "od najstarszych",
	"acceptedAt*desc": "od najnowszych",
	"level*asc": "od najprostszych",
	"level*desc": "od najtrudniejszych",
	"votesCount*asc": "od najmniej popularnych",
	"votesCount*desc": "od najpopularniejszych",
};

type OrderBy = typeof ordersBy[number];
type Order = typeof orders[number];

export type SortBy = Readonly<{ orderBy: OrderBy; order: Order }>;

export const parseQuerySortBy = (query: QueryParam | null): SortBy | null => {
	if (typeof query !== "string") {
		return null;
	}

	const [orderBy, order] = query.split("*");

	if (!orderBy || !order || !ordersBy.includes(orderBy) || !orders.includes(order)) {
		return null;
	}

	return { orderBy, order };
};
