'use client';
import { useState } from 'react';
import UploadButton from './UploadButton';

export default function DataGeneration() {
	const [tables, setTables] = useState([]);
	const [selectedTable, setSelectedTable] = useState(null);
	const [prompt, setPrompt] = useState('');
	const [temperature, setTemperature] = useState(0.5);
	const [maxTokens, setMaxTokens] = useState(100);
	const [executedSnippet, setExecutedSnippet] = useState('');

	// --- Handle file upload ---
	const handleFileUpload = async (file) => {
		console.log('Uploaded file:');
		const formData = new FormData();
		formData.append('file', file);

		const res = await fetch('http://localhost:8000/api/db/upload', {
			method: 'POST',
			body: formData,
		});

		const data = await res.json();
		console.log('Upload response:', data);

		if (data.success && data.summary?.tables?.length) {
			setTables(data.summary.tables);
			console.log('Extracted tables:', data.summary.tables);
			setSelectedTable(data.summary.tables[0]);
			setExecutedSnippet(data.summary.executed_snippet); // show first table by default
		}
	};

	// --- Handle table selection change ---
	const handleSelectChange = (e) => {
		const tableName = e.target.value;
		const table = tables.find((t) => t.table === tableName);
		setSelectedTable(table);
	};

	const handleGenerate = async () => {
		console.log(maxTokens);
		const res = await fetch('http://localhost:8000/api/llm/text-to-sql', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				schema_info: executedSnippet,
				temperature,
				tokens: maxTokens,
				text: prompt,
			}),
		});

		const data = await res.json();
		console.log('Response:', data);
	};

	return (
		<main className="flex-1 p-8 space-y-8">
			<div className="bg-white p-6 rounded-xl shadow border border-gray-200 w-full">
				<h2 className="text-xl font-semibold text-gray-900 mb-4">
					Data Generation & Schema Upload
				</h2>

				{/* Prompt input */}
				<input
					type="text"
					value={prompt}
					onChange={(e) => setPrompt(e.target.value)}
					placeholder="Enter your prompt here..."
					className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-200 focus:outline-none mb-4"
				/>

				{/* Upload */}
				<UploadButton onFileUpload={handleFileUpload} />

				{tables.length > 0 && (
					<p className="mt-4 text-green-700 font-medium">
						✅ {tables.length} tables detected from uploaded schema.
					</p>
				)}

				{/* Advanced Parameters */}
				<div className="mt-6">
					<h3 className="font-semibold text-gray-900 mb-2">
						Advanced Parameters
					</h3>

					<div className="flex items-center gap-4 flex-wrap">
						{/* Temperature */}
						<div className="flex items-center gap-3">
							<span className="text-sm text-gray-700 w-28">Temperature</span>
							<input
								type="range"
								min="0"
								max="1"
								step="0.1"
								value={temperature}
								onChange={(e) => setTemperature(parseFloat(e.target.value))}
								className="w-40"
							/>
							<span className="text-sm text-gray-600">{temperature}</span>
						</div>

						{/* Max Tokens */}
						<div className="flex items-center gap-2">
							<label
								htmlFor="tokens"
								className="text-sm text-gray-600"
							>
								Max Tokens
							</label>
							<input
								id="tokens"
								type="number"
								value={maxTokens}
								onChange={(e) => setMaxTokens(parseInt(e.target.value))}
								className="w-24 border border-gray-300 rounded px-2 py-1 text-gray-800 focus:ring-2 focus:ring-blue-200 focus:outline-none"
							/>
						</div>
					</div>
				</div>

				{/* Generate button */}
				<button
					onClick={handleGenerate}
					className="flex items-center gap-2 px-5 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900 transition mt-6"
				>
					Generate
				</button>
			</div>

			{/* Data Preview */}
			{selectedTable && (
				<div className="bg-white p-6 rounded-xl shadow border border-gray-200 w-full">
					<div className="flex justify-between items-center mb-4">
						<h3 className="font-semibold text-lg text-gray-900">
							Data Preview
						</h3>

						<select
							value={selectedTable.table}
							onChange={handleSelectChange}
							className="border border-gray-300 rounded px-2 py-1 text-gray-800 focus:ring-2 focus:ring-blue-200 focus:outline-none"
						>
							{tables.map((t) => (
								<option
									key={t.table}
									value={t.table}
								>
									{t.table}
								</option>
							))}
						</select>
					</div>

					{/* Table Display */}
					<div className="overflow-x-auto border rounded-lg">
						<table className="min-w-full border-collapse">
							<thead className="bg-gray-100 border-b">
								<tr>
									{selectedTable.columns.map((col) => (
										<th
											key={col}
											className="text-left px-4 py-2 text-sm font-semibold text-gray-700 border-b"
										>
											{col}
										</th>
									))}
								</tr>
							</thead>
							<tbody>
								{selectedTable.rows.length > 0 ? (
									selectedTable.rows.map((row, idx) => (
										<tr
											key={idx}
											className="hover:bg-gray-50 border-b"
										>
											{selectedTable.columns.map((col) => (
												<td
													key={col}
													className="px-4 py-2 text-sm text-gray-700"
												>
													{row[col] ?? ''}
												</td>
											))}
										</tr>
									))
								) : (
									<tr>
										<td
											colSpan={selectedTable.columns.length}
											className="text-center py-4 text-gray-500"
										>
											(No data in this table)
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
