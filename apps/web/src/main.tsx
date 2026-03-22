import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@tori/ui/globals.css'
import { App } from './app'

const root = document.getElementById('root')
if (root) {
	createRoot(root).render(
		<StrictMode>
			<App />
		</StrictMode>,
	)
}
