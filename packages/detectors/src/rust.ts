import { basename } from 'node:path'
import type { ProjectDetection } from '@tori/shared'

export async function detectRust(
	dirPath: string,
	files: Set<string>,
): Promise<ProjectDetection | null> {
	if (!files.has('Cargo.toml')) return null

	const name = basename(dirPath)
	return {
		type: 'rust',
		path: dirPath,
		name,
		confidence: 0.95,
		suggestedCommands: [
			{ id: `auto-${name}-run`, name: 'Run', script: 'cargo run', cwd: dirPath, group: 'dev', autoDetected: true },
			{ id: `auto-${name}-build`, name: 'Build', script: 'cargo build', cwd: dirPath, group: 'build', autoDetected: true },
			{ id: `auto-${name}-build-release`, name: 'Build Release', script: 'cargo build --release', cwd: dirPath, group: 'build', autoDetected: true },
			{ id: `auto-${name}-test`, name: 'Test', script: 'cargo test', cwd: dirPath, group: 'test', autoDetected: true },
			{ id: `auto-${name}-check`, name: 'Check', script: 'cargo check', cwd: dirPath, group: 'lint', autoDetected: true },
			{ id: `auto-${name}-clippy`, name: 'Clippy', script: 'cargo clippy', cwd: dirPath, group: 'lint', autoDetected: true },
		],
	}
}
