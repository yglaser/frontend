export default function DataTable() {
	const data = [
		{ id: '001', name: 'Sample Data 1', category: 'Category A', value: 245.5 },
		{ id: '002', name: 'Sample Data 2', category: 'Category B', value: 127.8 },
		{ id: '003', name: 'Sample Data 3', category: 'Category A', value: 389.2 },
	];

	return (
		<table className="w-full border border-gray-200 rounded-lg text-sm">
			<thead className="bg-gray-50 text-gray-700">
				<tr>
					<th className="p-2 text-left">ID</th>
					<th className="p-2 text-left">Name</th>
					<th className="p-2 text-left">Category</th>
					<th className="p-2 text-left">Value</th>
				</tr>
			</thead>
			<tbody>
				{data.map((row) => (
					<tr
						key={row.id}
						className="border-t border-gray-200 hover:bg-gray-50 transition"
					>
						<td className="p-2">{row.id}</td>
						<td className="p-2">{row.name}</td>
						<td className="p-2">{row.category}</td>
						<td className="p-2">{row.value.toFixed(2)}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
