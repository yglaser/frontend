'use client';

import { Database, MessageSquareText } from 'lucide-react';
// Removed unused import: useState

// Define the expected props
interface SidebarProps {
	activeView: 'data' | 'chat';
	setActiveView: (view: 'data' | 'chat') => void;
}

export default function Sidebar({ activeView, setActiveView }: SidebarProps) {
	// Removed: const [active, setActive] = useState('data');

	return (
		<aside className="w-64 bg-white border-r border-gray-200 p-6 flex-shrink-0">
			<h1 className="text-lg font-semibold mb-8 text-gray-900">
				Data Assistant
			</h1>

			<nav className="space-y-2">
				<button
					// Use the setter function passed from the parent
					onClick={() => setActiveView('data')}
					className={`w-full flex items-center gap-2 text-left px-3 py-2 rounded-lg font-medium transition ${
						activeView === 'data'
							? 'bg-indigo-600 text-white' // Changed color to match typical active selection
							: 'text-gray-700 hover:bg-gray-100'
					}`}
				>
					<Database className="w-4 h-4" />
					Data Generation
				</button>

				<button
					// Use the setter function passed from the parent
					onClick={() => setActiveView('chat')}
					className={`w-full flex items-center gap-2 text-left px-3 py-2 rounded-lg font-medium transition ${
						activeView === 'chat'
							? 'bg-indigo-600 text-white' // Changed color to match typical active selection
							: 'text-gray-700 hover:bg-gray-100'
					}`}
				>
					<MessageSquareText className="w-4 h-4" />
					Talk to your data
				</button>
			</nav>
		</aside>
	);
}
