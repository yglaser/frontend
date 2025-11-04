interface Props {
	label: string;
}

export default function ParameterSlider({ label }: Props) {
	return (
		<div className="flex-1">
			<label className="block text-sm text-gray-700 mb-1">{label}</label>
			<input
				type="range"
				min="0"
				max="1"
				step="0.1"
				defaultValue="0.7"
				className="w-full accent-blue-600"
			/>
		</div>
	);
}
