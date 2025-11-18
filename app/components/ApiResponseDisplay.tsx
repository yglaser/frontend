// src/components/ApiResponseDisplay.tsx
import { TalkToDataResponse } from '../types/types';
import ChartComponent from './ChartComponent';
import DataPreviewTable from './DataPreviewTable';

interface ApiResponseDisplayProps {
	response: TalkToDataResponse; // This is the object with { role, content, metadata, ... }
}

const ApiResponseDisplay = ({ response }: ApiResponseDisplayProps) => {
	// Extract metadata, which now contains all the data to display
	const metadata = response.metadata;

	// Check if metadata exists
	if (!metadata) {
		return (
			<div className="space-y-4">
				{/* Display the top-level content string from the AI */}
				<p>{response.content}</p>
				<p className="text-sm text-gray-500">
					No metadata was provided with this response.
				</p>
			</div>
		);
	}

	return (
		<div className="space-y-4">
			{/* Display the top-level content string first */}
			<p className="text-gray-800">{response.content}</p>

			{/* Generated SQL */}
			{metadata.sql_query && (
				<div className="space-y-2">
					<pre className="overflow-x-auto rounded-md bg-gray-900 p-3 font-mono text-sm text-gray-200">
						{metadata.sql_query.trim()}
					</pre>
				</div>
			)}

			{/* Query Result (Chart or Table) */}
			<div>
				{metadata.is_graphic && metadata.chart_json ? (
					<ChartComponent chartJson={metadata.chart_json} />
				) : metadata.preview ? (
					<DataPreviewTable preview={metadata.preview} />
				) : (
					<p className="text-sm text-gray-500">
						This query did not return a preview.
					</p>
				)}
			</div>
		</div>
	);
};

export default ApiResponseDisplay;
