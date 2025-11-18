// src/components/DataPreviewTable.tsx
import { DataPreview } from '../types/types';

interface DataPreviewTableProps {
	preview: DataPreview;
}

const DataPreviewTable = ({ preview }: DataPreviewTableProps) => {
	if (
		!preview ||
		!preview.columns ||
		!preview.rows ||
		preview.rows.length === 0
	) {
		return <p className="text-sm text-gray-500">No preview data available.</p>;
	}

	const { columns, rows } = preview;

	return (
		// Container adds horizontal scroll on small screens
		<div className="overflow-x-auto rounded-lg border border-gray-200">
			<table className="min-w-full divide-y divide-gray-200 text-sm">
				<thead className="bg-gray-50">
					<tr>
						{columns.map((colName) => (
							<th
								key={colName}
								className="px-4 py-2 text-left font-medium text-gray-600"
							>
								{colName}
							</th>
						))}
					</tr>
				</thead>
				<tbody className="divide-y divide-gray-200 bg-white">
					{rows.map((row, rowIndex) => (
						<tr
							key={rowIndex}
							className="hover:bg-gray-50"
						>
							{columns.map((colName) => (
								<td
									key={`${rowIndex}-${colName}`}
									className="whitespace-nowrap px-4 py-2 text-gray-700"
								>
									{String(row[colName])}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};

export default DataPreviewTable;
