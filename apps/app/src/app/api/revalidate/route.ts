import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { questionsListTag, questionTag } from "../../../lib/cacheTags";

const sha256 = (value: string) => createHash("sha256").update(value).digest();

const isAuthorized = (request: Request) => {
	const secret = process.env.REVALIDATE_SECRET;
	const authorization = request.headers.get("authorization");

	return Boolean(
		secret && authorization && timingSafeEqual(sha256(authorization), sha256(`Bearer ${secret}`)),
	);
};

const parseBody = (body: unknown) => {
	if (typeof body !== "object" || body === null || !("questionId" in body) || !("type" in body)) {
		return null;
	}

	const { questionId, type } = body;

	if (!Number.isInteger(questionId) || (type !== "question" && type !== "answer")) {
		return null;
	}

	return { questionId: questionId as number, type };
};

/** Called by the API after a question or an answer changes. */
export async function POST(request: Request) {
	if (!isAuthorized(request)) {
		return Response.json({ message: "Unauthorized" }, { status: 401 });
	}

	const body = parseBody(await request.json().catch(() => null));

	if (!body) {
		return Response.json({ message: "Invalid body" }, { status: 400 });
	}

	// `expire: 0` makes the next visitor wait for fresh content instead of getting a stale page
	revalidateTag(questionTag(body.questionId), { expire: 0 });

	if (body.type === "question") {
		revalidateTag(questionsListTag, { expire: 0 });
	}

	return new Response(null, { status: 204 });
}
