import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { app } from 'electron'
import type { Workspace } from '@tori/shared'

export class WorkspaceStore {
	private filePath: string
	private workspaces: Map<string, Workspace> = new Map()

	constructor() {
		const userDataPath = app.getPath('userData')
		mkdirSync(userDataPath, { recursive: true })
		this.filePath = join(userDataPath, 'workspaces.json')
		this.load()
	}

	private load() {
		try {
			if (existsSync(this.filePath)) {
				const data = JSON.parse(readFileSync(this.filePath, 'utf-8'))
				for (const ws of data) {
					this.workspaces.set(ws.id, ws)
				}
			}
		} catch {
			this.workspaces = new Map()
		}
	}

	private save() {
		const data = Array.from(this.workspaces.values())
		writeFileSync(this.filePath, JSON.stringify(data, null, 2))
	}

	list(): Workspace[] {
		return Array.from(this.workspaces.values()).sort((a, b) => b.updatedAt - a.updatedAt)
	}

	create(name: string, path: string): Workspace {
		const workspace: Workspace = {
			id: crypto.randomUUID(),
			name,
			path,
			commands: [],
			detectedProjects: [],
			createdAt: Date.now(),
			updatedAt: Date.now(),
		}
		this.workspaces.set(workspace.id, workspace)
		this.save()
		return workspace
	}

	update(id: string, data: Partial<Workspace>): Workspace {
		const existing = this.workspaces.get(id)
		if (!existing) throw new Error(`Workspace ${id} not found`)

		const updated = { ...existing, ...data, updatedAt: Date.now() }
		this.workspaces.set(id, updated)
		this.save()
		return updated
	}

	delete(id: string) {
		this.workspaces.delete(id)
		this.save()
	}
}
