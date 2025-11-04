'use client';

import { Database, MessageSquareText } from 'lucide-react';
import { useState } from 'react';

export default function Sidebar() {
	const [active, setActive] = useState('data');

	return (
		<aside className="w-64 bg-white border-r border-gray-200 p-6">
			<h1 className="text-lg font-semibold mb-8 text-gray-900">
				Data Assistant
			</h1>

			<nav className="space-y-2">
				<button
					onClick={() => setActive('data')}
					className={`w-full flex items-center gap-2 text-left px-3 py-2 rounded-lg font-medium transition ${
						active === 'data'
							? 'bg-gray-400 text-white'
							: 'text-gray-700 hover:bg-gray-100'
					}`}
				>
					<Database className="w-4 h-4" />
					Data Generation
				</button>

				<button
					onClick={() => setActive('chat')}
					className={`w-full flex items-center gap-2 text-left px-3 py-2 rounded-lg font-medium transition ${
						active === 'chat'
							? 'bg-gray-400 text-white'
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
