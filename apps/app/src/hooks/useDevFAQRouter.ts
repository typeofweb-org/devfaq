import { usePathname, useRouter } from "next/navigation";
import { useQueryParams } from "../providers/QueryParamsProvider";
import { useUser } from "./useUser";

export const useDevFAQRouter = () => {
	const router = useRouter();
	const searchParams = useQueryParams();
	const pathname = usePathname();
	const { userData } = useUser();

	const queryParams = Object.fromEntries(searchParams.entries());

	const mergeQueryParams = (data: Record<string, string>, href?: string) => {
		const params = { ...queryParams, ...data };
		const query = new URLSearchParams(params).toString();

		if (pathname) {
			router.push(`${href || pathname}?${query}`);
		}
	};

	const getLoginPageHref = () => `/login?previousPath=${pathname || "/"}`;

	const requireLoggedIn = <T>(callback: (...args: T[]) => unknown) => {
		if (!userData) {
			return () => router.push(getLoginPageHref());
		}

		return callback;
	};

	return { queryParams, mergeQueryParams, getLoginPageHref, requireLoggedIn };
};
