import { basename } from 'node:path'
import type { ProjectDetection } from '@tori/shared'

export async function detectGo(
	dirPath: string,
	files: Set<string>,
): Promise<ProjectDetection | null> {
	if (!files.has('go.mod')) return null

	const name = basename(dirPath)
	return {
		type: 'go',
		path: dirPath,
		name,
		confidence: 0.9,
		suggestedCommands: [
			{ id: `auto-${name}-run`, name: 'Run', script: 'go run .', cwd: dirPath, group: 'dev', autoDetected: true },
			{ id: `auto-${name}-build`, name: 'Build', script: 'go build .', cwd: dirPath, group: 'build', autoDetected: true },
			{ id: `auto-${name}-test`, name: 'Test', script: 'go test ./...', cwd: dirPath, group: 'test', autoDetected: true },
			{ id: `auto-${name}-vet`, name: 'Vet', script: 'go vet ./...', cwd: dirPath, group: 'lint', autoDetected: true },
		],
	}
}
