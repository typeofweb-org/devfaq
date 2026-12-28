"use client";

import { useRouter } from "next/navigation";
import GitHubLogo from "../../../public/icons/github-logo.svg";
import { useUser } from "../../hooks/useUser";
import { useQueryParams } from "../../providers/QueryParamsProvider";
import { openGitHubLoginPopup } from "../../lib/loginPopup";

export const GitHubLoginButton = () => {
	const searchParams = useQueryParams();
	const router = useRouter();
	const { refetchUser } = useUser();

	const previousPath = searchParams.get("previousPath") || "/";

	const handleClick = async () => {
		try {
			await openGitHubLoginPopup();

			if (await refetchUser()) {
				router.push(previousPath);
			}
		} catch (err) {
			console.error(err);
		}
	};

	return (
		<button
			onClick={() => {
				void handleClick();
			}}
			className="flex w-fit items-center rounded-lg border-2 border-neutral-300 bg-white p-2 text-zinc-800 transition-colors hover:bg-neutral-200"
		>
			<GitHubLogo className="mr-3" />
			Zaloguj się przez GitHuba
		</button>
	);
};
