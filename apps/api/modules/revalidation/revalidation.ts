import type { FastifyPluginAsync } from "fastify";
import FP from "fastify-plugin";
import ms from "ms";
import { fetch } from "undici";
import { getConfig } from "../../config/config.js";

type Change = Readonly<{
	type: "question" | "answer";
	questionId: number;
}>;

declare module "fastify" {
	interface FastifyInstance {
		revalidateApp: (change: Change) => Promise<void>;
	}
}

/**
 * Tells the app to drop its cached pages after a question or an answer changes.
 * The change is already saved at this point, so a failure is only logged:
 * the app refreshes its pages on a timer anyway.
 */
const revalidation: FastifyPluginAsync = async (fastify) => {
	const appUrl = getConfig("APP_URL");
	const secret = getConfig("REVALIDATE_SECRET");
	const isConfigured = Boolean(appUrl && secret);

	if (!isConfigured) {
		fastify.log.warn("APP_URL or REVALIDATE_SECRET not provided, app cache won't be revalidated.");
	}

	fastify.decorate("revalidateApp", async (change: Change) => {
		if (!isConfigured) {
			return;
		}

		try {
			const response = await fetch(`${appUrl}/api/revalidate`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${secret}`,
				},
				body: JSON.stringify(change),
				signal: AbortSignal.timeout(ms("3 seconds")),
			});

			if (!response.ok) {
				throw new Error(`Unexpected status: ${response.status}`);
			}
		} catch (err) {
			fastify.log.error({ err, change }, "Could not revalidate the app cache");
		}
	});
};

const revalidationPlugin = FP(revalidation);

export default revalidationPlugin;
