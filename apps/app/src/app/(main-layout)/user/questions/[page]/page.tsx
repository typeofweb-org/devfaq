import { redirect } from "next/navigation";
import { PrivateRoute } from "../../../../../components/PrivateRoute";
import { UserQuestions } from "../../../../../components/UserQuestions/UserQuestions";
import { parseQueryLevels } from "../../../../../lib/level";
import { parseTechnologyQuery } from "../../../../../lib/technologies";
import { Params, SearchParams } from "../../../../../types";

export default async function UserQuestionsPage({
	params,
	searchParams,
}: {
	params: Params<"page">;
	searchParams: SearchParams<"technology" | "level">;
}) {
	const { page: pageParam } = await params;
	const query = await searchParams;
	const page = Number.parseInt(pageParam);
	const technology = parseTechnologyQuery(query.technology);
	const levels = parseQueryLevels(query.level);

	if (Number.isNaN(page)) {
		return redirect("/user/questions");
	}

	return (
		<PrivateRoute loginPreviousPath="/">
			<UserQuestions page={page} technology={technology} levels={levels} />
		</PrivateRoute>
	);
}
