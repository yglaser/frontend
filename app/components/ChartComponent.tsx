// src/components/ChartComponent.tsx
import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	BarElement,
	LineElement,
	PointElement,
	ArcElement,
	Title,
	Tooltip,
	Legend,
} from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import { ChartJson } from '../types/types';

ChartJS.register(
	CategoryScale,
	LinearScale,
	BarElement,
	LineElement,
	PointElement,
	ArcElement,
	Title,
	Tooltip,
	Legend,
);

interface ChartComponentProps {
	chartJson: ChartJson;
}

// This is the placeholder from your image
const ChartPlaceholder = () => (
	<div className="flex min-h-[300px] w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-4 text-center">
		<h3 className="text-sm font-semibold uppercase tracking-wide text-gray-600">
			BAR PLOT VISUALIZATION
		</h3>
		<p className="mt-2 text-sm text-gray-500">[Visualization Placeholder]</p>
		<p className="mt-4 text-xs text-gray-400">
			[Bar Chart Placeholder. Using react-chartjs-2 with mock data]
		</p>
	</div>
);

const ChartComponent = ({ chartJson }: ChartComponentProps) => {
	// Check if data is invalid or empty
	if (
		!chartJson ||
		!chartJson.type ||
		!chartJson.data?.datasets?.[0]?.data?.length
	) {
		// Show the placeholder if no data
		return <ChartPlaceholder />;
	}

	const { type, data, options } = chartJson;

	// Dynamically render the correct chart component
	switch (type.toLowerCase()) {
		case 'bar':
			return (
				<Bar
					options={options}
					data={data}
				/>
			);
		case 'line':
			return (
				<Line
					options={options}
					data={data}
				/>
			);
		case 'pie':
			return (
				<Pie
					options={options}
					data={data}
				/>
			);
		default:
			return <ChartPlaceholder />;
	}
};

export default ChartComponent;
