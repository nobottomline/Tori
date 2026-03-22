import { readdir, stat } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { IGNORED_DIRECTORIES } from '@tori/shared'
import type { ProjectDetection } from '@tori/shared'
import { detectDocker } from './docker'
import { detectGo } from './go'
import { detectNode } from './node'
import { detectPython } from './python'
import { detectRust } from './rust'

const detectors = [detectNode, detectRust, detectGo, detectPython, detectDocker]

export async function scanDirectory(
	rootPath: string,
	maxDepth = 4,
): Promise<ProjectDetection[]> {
	const results: ProjectDetection[] = []
	await scanRecursive(rootPath, 0, maxDepth, results)
	return results.sort((a, b) => b.confidence - a.confidence)
}

async function scanRecursive(
	dirPath: string,
	depth: number,
	maxDepth: number,
	results: ProjectDetection[],
): Promise<void> {
	if (depth > maxDepth) return

	const dirName = basename(dirPath)
	if (IGNORED_DIRECTORIES.has(dirName) && depth > 0) return

	let entries: string[]
	try {
		entries = await readdir(dirPath)
	} catch {
		return
	}

	const filesSet = new Set(entries)

	for (const detector of detectors) {
		const detection = await detector(dirPath, filesSet)
		if (detection && detection.confidence > 0.3) {
			results.push(detection)
		}
	}

	for (const entry of entries) {
		if (IGNORED_DIRECTORIES.has(entry)) continue
		if (entry.startsWith('.')) continue

		const fullPath = join(dirPath, entry)
		try {
			const s = await stat(fullPath)
			if (s.isDirectory()) {
				await scanRecursive(fullPath, depth + 1, maxDepth, results)
			}
		} catch {
			continue
		}
	}
}
