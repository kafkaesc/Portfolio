import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	reactStrictMode: true,
	// The employees API opens data/employees.db by path,
	// so Next can't find it on its own. Keys are route globs.
	// '**' covers every route under /api/sw/.
	outputFileTracingIncludes: {
		'/api/sw/**': ['./data/employees.db'],
	},
};

export default nextConfig;
