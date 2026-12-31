import {defineConfig} from 'vite-plus';

export default defineConfig({
	test: {
		environment: 'happy-dom',
		globals: true,
		include: ['**/*.test.{ts,tsx}', '**/*.spec.{ts,tsx}'],
		setupFiles: ['./test/setup.ts']
	}
});
