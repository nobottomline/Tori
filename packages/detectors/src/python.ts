import { basename } from 'node:path'
import type { Command, ProjectDetection } from '@tori/shared'

export async function detectPython(
	dirPath: string,
	files: Set<string>,
): Promise<ProjectDetection | null> {
	const hasPyproject = files.has('pyproject.toml')
	const hasRequirements = files.has('requirements.txt')
	const hasSetupPy = files.has('setup.py')
	const hasManagePy = files.has('manage.py')

	if (!hasPyproject && !hasRequirements && !hasSetupPy && !hasManagePy) return null

	const name = basename(dirPath)
	const commands: Command[] = []

	if (hasManagePy) {
		commands.push(
			{ id: `auto-${name}-runserver`, name: 'Dev Server', script: 'python manage.py runserver', cwd: dirPath, group: 'dev', autoDetected: true },
			{ id: `auto-${name}-migrate`, name: 'Migrate', script: 'python manage.py migrate', cwd: dirPath, group: 'build', autoDetected: true },
			{ id: `auto-${name}-test`, name: 'Test', script: 'python manage.py test', cwd: dirPath, group: 'test', autoDetected: true },
		)
	} else {
		commands.push(
			{ id: `auto-${name}-install`, name: 'Install', script: hasPyproject ? 'pip install -e .' : 'pip install -r requirements.txt', cwd: dirPath, group: 'build', autoDetected: true },
			{ id: `auto-${name}-test`, name: 'Test', script: 'pytest', cwd: dirPath, group: 'test', autoDetected: true },
		)
	}

	return {
		type: 'python',
		path: dirPath,
		name,
		confidence: hasManagePy ? 0.9 : 0.7,
		suggestedCommands: commands,
	}
}
