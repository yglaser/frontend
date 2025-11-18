// src/components/DatabaseSchema.tsx

import { DbTable } from '../types/types';

interface DatabaseSchemaProps {
	tables: DbTable[];
}

const DatabaseSchema = ({ tables }: DatabaseSchemaProps) => {
	return (
		<div
			style={{
				padding: '20px',
				background: '#ffffff',
				borderRadius: '12px',
				boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
			}}
		>
			<h2
				style={{
					borderBottom: '1px solid #eee',
					paddingBottom: '10px',
					marginBottom: '20px',
					color: '#333',
				}}
			>
				Database Schema
			</h2>
			{tables.map((table) => (
				<div
					key={table.uuid}
					style={{
						marginBottom: '2rem',
						border: '1px solid #f0f0f0',
						borderRadius: '8px',
						padding: '15px',
						background: '#fdfdfd',
					}}
				>
					<h3 style={{ marginTop: '0', color: '#444' }}>Table: {table.name}</h3>
					<h4
						style={{
							borderBottom: '1px dashed #eee',
							paddingBottom: '5px',
							marginBottom: '10px',
							color: '#666',
						}}
					>
						Columns
					</h4>
					<ul style={{ listStyleType: 'none', padding: '0' }}>
						{table.columns.map((col) => (
							<li
								key={col.uuid}
								style={{ marginBottom: '5px' }}
							>
								<strong style={{ color: '#1a73e8' }}>{col.name}</strong>:{' '}
								{col.type}
								{col.primary_key
									? ' <span style="font-weight: bold; color: #d32f2f;">[PK]</span>'
									: ''}
							</li>
						))}
					</ul>
					<h4
						style={{
							borderBottom: '1px dashed #eee',
							paddingBottom: '5px',
							marginBottom: '10px',
							color: '#666',
						}}
					>
						Sample Rows
					</h4>
					{table.rows.length > 0 ? (
						<div className="table-container">
							<table>
								<thead>
									<tr>
										{table.columns.map((col) => (
											<th key={col.uuid}>{col.name}</th>
										))}
									</tr>
								</thead>
								<tbody>
									{table.rows.map((row) => (
										<tr key={row.uuid}>
											{table.columns.map((col) => (
												<td key={`${row.uuid}-${col.uuid}`}>
													{String(row[col.name])}
												</td>
											))}
										</tr>
									))}
								</tbody>
							</table>
						</div>
					) : (
						<p style={{ fontStyle: 'italic', color: '#888' }}>
							No sample rows provided for this table.
						</p>
					)}
				</div>
			))}
		</div>
	);
};

export default DatabaseSchema;
