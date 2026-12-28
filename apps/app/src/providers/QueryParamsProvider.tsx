"use client";

import { useSearchParams } from "next/navigation";
import { createContext, ReactNode, Suspense, useContext, useLayoutEffect, useState } from "react";

const EMPTY_QUERY_PARAMS = new URLSearchParams();

const QueryParamsContext = createContext<URLSearchParams>(EMPTY_QUERY_PARAMS);

const QueryParamsSync = ({ onChange }: { onChange: (queryParams: URLSearchParams) => void }) => {
	const searchParams = useSearchParams();

	useLayoutEffect(() => {
		onChange(new URLSearchParams(searchParams?.toString()));
	}, [onChange, searchParams]);

	return null;
};

/**
 * Cached pages are rendered without knowing the query string, and calling `useSearchParams`
 * directly would drop everything up to the nearest Suspense boundary from their HTML.
 * Only `QueryParamsSync` is affected here: the rest renders with empty params first
 * and gets the real ones right after hydration.
 */
export const QueryParamsProvider = ({ children }: { readonly children: ReactNode }) => {
	const [queryParams, setQueryParams] = useState<URLSearchParams>(EMPTY_QUERY_PARAMS);

	return (
		<QueryParamsContext.Provider value={queryParams}>
			<Suspense fallback={null}>
				<QueryParamsSync onChange={setQueryParams} />
			</Suspense>
			{children}
		</QueryParamsContext.Provider>
	);
};

export const useQueryParams = () => useContext(QueryParamsContext);
