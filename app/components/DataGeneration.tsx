'use client';
import { useState, useCallback } from 'react';
import UploadButton from './UploadButton';

// The interfaces remain the same.
interface TableInfo {
	name: string;
	columns: ColumnDefinition[];
	rows: any[];
	uuid?: string;
}

interface ColumnDefinition {
	name: string;
	type: string;
	nullable: boolean;
	primary_key: boolean;
	default: string | null;
	uuid: string;
}
type TablesState = TableInfo[];
type SelectedTableState = TableInfo | null;

export default function DataGeneration() {
	const [tables, setTables] = useState<TablesState>([]);
	const [selectedTable, setSelectedTable] = useState<SelectedTableState>(null);
	const [prompt, setPrompt] = useState('');
	const [temperature, setTemperature] = useState(0.5);
	const [maxTokens, setMaxTokens] = useState(100);
	const [executedSnippet, setExecutedSnippet] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [lastActionSuccess, setLastActionSuccess] = useState(false);

	interface ApiResponse {
		success: boolean;
		summary?: { tables?: TableInfo[]; executed_snippet?: string };
	}

	// Helper function to update tables (used in both upload and generate)
	const updateTables = (data: ApiResponse) => {
		const summary = data.summary;

		if (data.success && summary?.tables) {
			// Using || [] ensures we always set an array, even if the API sends an unexpected null/undefined
			const retrievedTables = summary.tables || [];
			setTables(retrievedTables);
			console.log('Extracted tables:', retrievedTables);

			if (summary.executed_snippet) {
				setExecutedSnippet(summary.executed_snippet);
			}
			return true;
		}
		return false;
	};

	// Function to handle switching the displayed table
	const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		const tableUuid = e.target.value;
		const table = tables.find((t) => t.uuid === tableUuid);
		if (table) {
			setSelectedTable(table);
		}
	};

	const handleFileUpload = useCallback(async (file: File) => {
		console.log('Uploaded file:', file.name);
		setIsLoading(true);
		setLastActionSuccess(false);
		try {
			const formData = new FormData();
			formData.append('file', file);

			const res = await fetch('http://localhost:8000/api/db/upload', {
				method: 'POST',
				body: formData,
			});

			// Ensure data is typed correctly
			const data: ApiResponse = await res.json();
			console.log('Upload response:', data);

			// Accessing data.summary.tables safely
			const uploadedTables = data.summary?.tables || [];

			if (updateTables(data) && uploadedTables.length > 0) {
				setSelectedTable(uploadedTables[0]);
			} else {
				setSelectedTable(null);
			}
		} catch (error) {
			console.error('File upload failed:', error);
		} finally {
			setIsLoading(false);
		}
	}, []);

	const handleGenerate = async () => {
		const isGenerateDisabled = tables.length === 0 || isLoading;
		if (isGenerateDisabled) return;

		console.log(`Generating data with prompt: "${prompt}"`);
		setIsLoading(true);
		setLastActionSuccess(false);

		try {
			const res = await fetch('http://localhost:8000/api/llm/text-to-sql', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					text: prompt,
					temperature: temperature,
					tokens: maxTokens,
					schema_info: executedSnippet,
				}),
			});

			const data: ApiResponse = await res.json();

			console.log('Generation response:', data);

			if (updateTables(data)) {
				const newTables = data.summary?.tables || [];
				if (newTables.length > 0) {
					const currentSelectedUuid = selectedTable?.uuid;
					// Find the previously selected table by UUID, or default to the first one in the new list
					const updatedSelectedTable =
						newTables.find((t) => t.uuid === currentSelectedUuid) ||
						newTables[0];
					setSelectedTable(updatedSelectedTable);
				} else {
					setSelectedTable(null);
				}

				setLastActionSuccess(true);
				setTimeout(() => setLastActionSuccess(false), 3000);
			}
		} catch (error) {
			console.error('Data generation failed:', error);
		} finally {
			setIsLoading(false);
		}
	};

	// Recalculate disable status outside of handlers for clarity
	const isGenerateDisabled = tables.length === 0 || isLoading;

	return (
		<main className="flex-1 p-8 space-y-8">
			<div className="bg-white p-6 rounded-xl shadow border border-gray-200 w-full">
				<h2 className="text-xl font-semibold text-gray-900 mb-4">
					Data Generation & Schema Upload
				</h2>

				<input
					type="text"
					value={prompt}
					onChange={(e) => setPrompt(e.target.value)}
					placeholder="Enter your prompt here..."
					className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none mb-4 transition duration-150"
				/>

				<UploadButton
					onFileUpload={handleFileUpload}
					disabled={isLoading}
				/>

				{isLoading && (
					<p className="mt-4 text-blue-600 font-medium animate-pulse">
						Processing... Please wait for file upload or data generation.
					</p>
				)}

				{tables.length > 0 && !isLoading && !lastActionSuccess && (
					<p className="mt-4 text-green-700 font-medium">
						✅ **{tables.length} tables** loaded. You can now generate data.
					</p>
				)}

				{tables.length === 0 && !isLoading && (
					<p className="mt-4 text-red-500 font-medium">
						⚠️ Please upload a schema file (SQL or JSON) to enable generation.
					</p>
				)}

				{/* Temporary success message after successful data generation */}
				{lastActionSuccess && !isLoading && (
					<p className="mt-4 text-indigo-700 font-bold bg-indigo-50 p-3 rounded-lg border border-indigo-300 transition duration-300">
						🎉 Data generation successful! The table schemas and data snapshots
						have been reloaded.
					</p>
				)}

				<div className="mt-6">
					<h3 className="font-semibold text-gray-900 mb-2">
						Advanced Parameters
					</h3>

					<div className="flex items-center gap-4 flex-wrap">
						<div className="flex items-center gap-3">
							<span className="text-sm text-gray-700 w-28">Temperature</span>
							<input
								type="range"
								min="0"
								max="1"
								step="0.1"
								value={temperature}
								onChange={(e) => setTemperature(parseFloat(e.target.value))}
								className="w-40 h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer range-lg transition duration-150"
							/>
							<span className="text-sm text-gray-600 font-mono w-6">
								{temperature.toFixed(1)}
							</span>
						</div>

						<div className="flex items-center gap-2">
							<label
								htmlFor="tokens"
								className="text-sm text-gray-700"
							>
								Max Tokens
							</label>
							<input
								id="tokens"
								type="number"
								min="10"
								max="2048"
								value={maxTokens}
								// Ensure conversion is safe
								onChange={(e) => setMaxTokens(parseInt(e.target.value) || 10)}
								className="w-24 border border-gray-300 rounded-lg px-2 py-1 text-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-150"
							/>
						</div>
					</div>
				</div>

				{/* Generate Button: Disabled if no file is uploaded or currently loading */}
				<button
					onClick={handleGenerate}
					disabled={isGenerateDisabled}
					className={`flex items-center justify-center gap-2 px-6 py-2 rounded-lg font-semibold transition duration-200 ease-in-out mt-6 w-full sm:w-auto
                        ${
													isGenerateDisabled
														? 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
														: 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/50'
												}
                    `}
				>
					{isLoading ? (
						<>
							<svg
								className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
							>
								<circle
									className="opacity-25"
									cx="12"
									cy="12"
									r="10"
									stroke="currentColor"
									strokeWidth="4"
								></circle>
								<path
									className="opacity-75"
									fill="currentColor"
									d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
								></path>
							</svg>
							Generating...
						</>
					) : (
						'Generate Data'
					)}
				</button>
			</div>

			{/* --- Table Display Section (Restored) --- */}
			{selectedTable && (
				<div className="bg-white p-6 rounded-xl shadow border border-gray-200 w-full">
					<div className="flex justify-between items-center mb-4">
						<h3 className="font-semibold text-lg text-gray-900">
							Data Preview: {selectedTable.name}
						</h3>
						{/* Table Selector */}
						<select
							value={selectedTable.uuid}
							onChange={handleSelectChange}
							className="border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-150"
						>
							{tables.map((t) => (
								<option
									key={t.uuid}
									value={t.uuid}
								>
									{t.name}
								</option>
							))}
						</select>
					</div>

					{/* Table Grid */}
					<div className="overflow-x-auto border rounded-lg">
						<table className="min-w-full border-collapse">
							<thead className="bg-gray-100 border-b">
								<tr>
									{selectedTable.columns.map((col) => (
										<th
											key={col.uuid}
											className="text-left px-4 py-3 text-sm font-semibold text-gray-700 border-b"
										>
											{col.name} ({col.type})
										</th>
									))}
								</tr>
							</thead>
							<tbody>
								{selectedTable.rows.length > 0 ? (
									selectedTable.rows.slice(0, 10).map(
										(
											row,
											idx, // Limit to 10 rows for preview
										) => (
											<tr
												key={idx}
												className="hover:bg-gray-50 border-b last:border-b-0"
											>
												{selectedTable.columns.map((col) => (
													<td
														key={col.uuid}
														className="px-4 py-2 text-sm text-gray-700 whitespace-nowrap"
													>
														{String(row[col.name] ?? '')}
													</td>
												))}
											</tr>
										),
									)
								) : (
									<tr>
										<td
											colSpan={selectedTable.columns.length}
											className="text-center py-6 text-gray-500 italic"
										>
											(No data rows found for this table. Generate data above!)
										</td>
									</tr>
								)}
							</tbody>
						</table>
					</div>
				</div>
			)}
		</main>
	);
}
