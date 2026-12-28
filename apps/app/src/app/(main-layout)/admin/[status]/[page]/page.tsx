import { redirect } from "next/navigation";
import { AdminPanel } from "../../../../../components/AdminPanel/AdminPanel";
import { PrivateRoute } from "../../../../../components/PrivateRoute";
import { parseQueryLevels } from "../../../../../lib/level";
import { statuses } from "../../../../../lib/question";
import { parseTechnologyQuery } from "../../../../../lib/technologies";
import { Params, SearchParams } from "../../../../../types";

export default async function AdminPage({
	params,
	searchParams,
}: {
	params: Params<"status" | "page">;
	searchParams: SearchParams<"technology" | "level">;
}) {
	const { status, page: pageParam } = await params;
	const query = await searchParams;
	const page = Number.parseInt(pageParam);
	const technology = parseTechnologyQuery(query.technology);
	const levels = parseQueryLevels(query.level);

	if (Number.isNaN(page) || !statuses.includes(status)) {
		return redirect("/admin");
	}

	return (
		<PrivateRoute role="admin" loginPreviousPath="/">
			<AdminPanel page={page} technology={technology} status={status} levels={levels} />
		</PrivateRoute>
	);
}
