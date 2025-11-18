// src/components/TalkToYourData.tsx
import { useState } from 'react';
import { TalkToDataResponse } from '../types/types';
import ApiResponseDisplay from './ApiResponseDisplay';

// Define the shape of a chat message
interface ChatMessage {
	id: string;
	role: 'user' | 'ai';
	query?: string; // The user's text
	response?: TalkToDataResponse; // The AI's full response
	isLoading?: boolean;
	error?: string;
}

// This is the shape the backend /talk-to-data endpoint expects
interface BackendChatMessage {
	role: 'user' | 'assistant';
	content: string;
	metadata: { [key: string]: any } | null;
}

const TalkToYourData = () => {
	const [query, setQuery] = useState<string>('');
	const [messages, setMessages] = useState<ChatMessage[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	// --- NEW: Add state to track the conversation ID ---
	const [conversationId, setConversationId] = useState<string | null>(null);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!query.trim() || isLoading) return;

		setIsLoading(true);

		// 1. Create the new user message for the UI
		const userMessage: ChatMessage = {
			id: `user-${Date.now()}`,
			role: 'user',
			query: query,
		};
		const aiLoadingMessage: ChatMessage = {
			id: `ai-${Date.now()}`,
			role: 'ai',
			isLoading: true,
		};

		// 2. --- NEW: Build the backend history ---
		// Transform frontend 'messages' state into the format the backend expects
		const backendHistory: BackendChatMessage[] = messages
			.map((msg): BackendChatMessage | null => {
				if (msg.role === 'user') {
					return {
						role: 'user',
						content: msg.query || '',
						metadata: null,
					};
				} else if (msg.role === 'ai' && msg.response) {
					// Re-use the response object which matches the backend format
					return {
						role: msg.response.role, // This will be 'assistant'
						content: msg.response.content,
						metadata: msg.response.metadata,
					};
				}
				return null; // Skip loading/error messages in history
			})
			.filter((msg): msg is BackendChatMessage => msg !== null);

		// Add the *new* user query to the history being sent
		backendHistory.push({
			role: 'user',
			content: query,
			metadata: null,
		});

		// 3. --- NEW: Create the full request body ---
		const requestBody = {
			history: backendHistory,
			conversation_id: conversationId,
			schema_info: null, // We assume schema is managed server-side
			temperature: 0.1,
		};

		// 4. Add UI messages and clear input
		setMessages([...messages, userMessage, aiLoadingMessage]);
		setQuery(''); // Clear the input

		try {
			// 5. --- MODIFIED: Send the new request body ---
			const apiResponse = await fetch(
				'http://localhost:8000/api/llm/talk-to-data',
				{
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify(requestBody), // Send the full conversation
				},
			);

			const data: TalkToDataResponse = await apiResponse.json();

			if (!apiResponse.ok) {
				throw new Error((data as any).detail || 'An unknown error occurred');
			}

			// 6. --- NEW: Save the conversation ID ---
			setConversationId(data.conversation_id);

			// Create the final AI response message
			const aiResponseMessage: ChatMessage = {
				id: aiLoadingMessage.id, // Use the same ID to replace the loading bubble
				role: 'ai',
				response: data, // 'data' is the full TalkToDataResponse
			};

			// Replace the loading message with the actual response
			setMessages((prevMessages) =>
				prevMessages.map((msg) =>
					msg.id === aiLoadingMessage.id ? aiResponseMessage : msg,
				),
			);
		} catch (err) {
			const errorMsg =
				err instanceof Error ? err.message : 'Failed to fetch data';
			// Replace the loading message with an error message
			setMessages((prevMessages) =>
				prevMessages.map((msg) =>
					msg.id === aiLoadingMessage.id
						? { ...msg, isLoading: false, error: errorMsg }
						: msg,
				),
			);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		// Main content container: flex-col to push input to bottom
		<div className="flex h-full flex-col bg-gray-100">
			{/* Header */}
			<header className="border-b border-gray-200 bg-white p-4">
				<h1 className="text-xl font-bold text-gray-800">Talk to Your Data</h1>
			</header>

			{/* Chat History: flex-1 to take up remaining space, overflow-y-auto to scroll */}
			<div className="flex-1 space-y-6 overflow-y-auto p-4">
				{messages.map((msg) => (
					<div
						key={msg.id}
						className="flex items-start space-x-3"
					>
						{/* Icon */}
						<div
							className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full font-bold text-white
                ${msg.role === 'user' ? 'bg-blue-500' : 'bg-gray-700'}
              `}
						>
							{msg.role === 'user' ? 'U' : '🤖'}
						</div>

						{/* Bubble Content */}
						<div className="min-w-0 flex-1 rounded-lg bg-white p-4 shadow-sm border border-gray-200">
							{msg.role === 'user' && (
								<p className="text-gray-800">{msg.query}</p>
							)}
							{msg.role === 'ai' && (
								<>
									{msg.isLoading && (
										<p className="animate-pulse text-gray-500">Thinking...</p>
									)}
									{msg.error && (
										<p className="font-medium text-red-600">
											<strong>Error:</strong> {msg.error}
										</p>
									)}
									{msg.response && (
										// ApiResponseDisplay receives the full response object
										<ApiResponseDisplay response={msg.response} />
									)}
								</>
							)}
						</div>
					</div>
				))}
			</div>

			{/* Input Form: Sits at the bottom */}
			<form
				onSubmit={handleSubmit}
				className="border-t border-gray-200 bg-white p-4"
			>
				<div className="flex w-full items-center space-x-2 rounded-full border border-gray-300 p-1 focus-within:ring-2 focus-within:ring-blue-500">
					<input
						type="text"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="Ask a question about your data"
						className="flex-1 border-none bg-transparent p-2 text-gray-800 placeholder-gray-500 focus:outline-none"
						disabled={isLoading}
					/>
					<button
						type="submit"
						disabled={isLoading}
						className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
					>
						Send
					</button>
				</div>
			</form>
		</div>
	);
};

export default TalkToYourData;