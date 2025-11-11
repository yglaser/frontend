import { Upload } from 'lucide-react';
import React, { ChangeEvent } from 'react';

interface UploadButtonProps {
	onFileUpload: (file: File) => Promise<void> | void;
	disabled?: boolean;
}

export default function UploadButton({ onFileUpload }: UploadButtonProps) {
	const handleChange = async (e: ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];

		if (file && onFileUpload) {
			await onFileUpload(file);
		}
	};

	return (
		<div className="flex items-center gap-3">
			<label className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition font-medium cursor-pointer">
				<Upload className="w-4 h-4" />
				Upload DDL Schema
				<input
					type="file"
					accept=".sql,.json"
					hidden
					onChange={handleChange}
				/>
			</label>
		</div>
	);
}
