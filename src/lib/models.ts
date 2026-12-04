import { gateway } from "@ai-sdk/gateway";

// Every model call goes through the Vercel AI Gateway, which signs in with
// the deployment's OIDC token (or AI_GATEWAY_API_KEY locally). Swap a model
// by setting its env var to another "provider/model" id; no code change.
export const prodModel = () =>
	gateway(process.env.PROD_MODEL_ID || "openai/gpt-5");

export const themeModel = () =>
	gateway(process.env.THEME_MODEL_ID || "openai/gpt-4o-mini");

export const embeddingModel = () =>
	gateway.textEmbeddingModel(
		process.env.EMBEDDING_MODEL_ID || "openai/text-embedding-3-small",
	);
