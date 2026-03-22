import { readFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import type { Command, ProjectDetection, ProjectType } from '@tori/shared'

export async function detectNode(
	dirPath: string,
	files: Set<string>,
): Promise<ProjectDetection | null> {
	if (!files.has('package.json')) return null

	try {
		const raw = await readFile(join(dirPath, 'package.json'), 'utf-8')
		const pkg = JSON.parse(raw)
		const deps = { ...pkg.dependencies, ...pkg.devDependencies }
		const scripts: Record<string, string> = pkg.scripts ?? {}

		let type: ProjectType = 'node'
		let confidence = 0.5

		if (deps.next) {
			type = 'nextjs'
			confidence = 0.95
		} else if (deps.svelte || deps['@sveltejs/kit']) {
			type = 'svelte'
			confidence = 0.9
		} else if (deps.vue || deps.nuxt) {
			type = 'vue'
			confidence = 0.9
		} else if (deps['@angular/core']) {
			type = 'angular'
			confidence = 0.9
		} else if (deps.astro) {
			type = 'astro'
			confidence = 0.9
		} else if (deps.react) {
			type = 'react'
			confidence = 0.8
		}

		const suggestedCommands: Command[] = []
		const name = basename(dirPath)

		for (const [scriptName, scriptCmd] of Object.entries(scripts)) {
			const group = categorizeScript(scriptName)
			suggestedCommands.push({
				id: `auto-${name}-${scriptName}`,
				name: scriptName,
				script: `npm run ${scriptName}`,
				cwd: dirPath,
				group,
				autoDetected: true,
			})
		}

		return {
			type,
			path: dirPath,
			name: pkg.name ?? name,
			confidence,
			suggestedCommands,
		}
	} catch {
		return null
	}
}

function categorizeScript(name: string): string {
	if (name.includes('dev') || name.includes('start') || name.includes('serve')) return 'dev'
	if (name.includes('build') || name.includes('compile')) return 'build'
	if (name.includes('test') || name.includes('spec')) return 'test'
	if (name.includes('lint') || name.includes('format') || name.includes('check')) return 'lint'
	if (name.includes('deploy') || name.includes('release') || name.includes('publish'))
		return 'deploy'
	return 'other'
}
