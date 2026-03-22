import { basename } from 'node:path'
import type { ProjectDetection } from '@tori/shared'

export async function detectDocker(
	dirPath: string,
	files: Set<string>,
): Promise<ProjectDetection | null> {
	const hasCompose =
		files.has('docker-compose.yml') ||
		files.has('docker-compose.yaml') ||
		files.has('compose.yml') ||
		files.has('compose.yaml')

	if (!hasCompose) return null

	const composeFile =
		['docker-compose.yml', 'docker-compose.yaml', 'compose.yml', 'compose.yaml'].find((f) =>
			files.has(f),
		) ?? 'docker-compose.yml'

	const name = basename(dirPath)
	return {
		type: 'docker',
		path: dirPath,
		name,
		confidence: 0.85,
		suggestedCommands: [
			{ id: `auto-${name}-up`, name: 'Docker Up', script: `docker compose -f ${composeFile} up -d`, cwd: dirPath, group: 'dev', autoDetected: true },
			{ id: `auto-${name}-down`, name: 'Docker Down', script: `docker compose -f ${composeFile} down`, cwd: dirPath, group: 'dev', autoDetected: true },
			{ id: `auto-${name}-logs`, name: 'Docker Logs', script: `docker compose -f ${composeFile} logs -f`, cwd: dirPath, group: 'dev', autoDetected: true },
			{ id: `auto-${name}-build`, name: 'Docker Build', script: `docker compose -f ${composeFile} build`, cwd: dirPath, group: 'build', autoDetected: true },
		],
	}
}
