import type { NextConfig } from "next";
import { BASE_PATH } from "./src/lib/basePath";

const nextConfig: NextConfig = {
	basePath: BASE_PATH,
	async redirects() {
		return [
			{
				source: "/",
				has: [{ type: "host", value: "refract.andrei.bio" }],
				destination: `https://lab.andrei.bio${BASE_PATH}`,
				basePath: false,
				permanent: false,
			},
		];
	},
};

export default nextConfig;
