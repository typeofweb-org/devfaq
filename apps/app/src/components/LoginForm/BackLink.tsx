"use client";

import Link from "next/link";
import { useQueryParams } from "../../providers/QueryParamsProvider";

export const BackLink = () => {
	const searchParams = useQueryParams();
	const previousPath = searchParams.get("previousPath") || "/";

	return (
		<Link
			href={previousPath}
			className="text-sm text-white underline transition-opacity hover:opacity-80"
		>
			Powrót do strony głównej
		</Link>
	);
};
