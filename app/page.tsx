'use client';

import { useState } from 'react';
import Sidebar from './components/Sidebar';
// Removed unused imports: ParameterSlider, DataTable, UploadButton,
import DataGeneration from './components/DataGeneration';
import TalkToYourData from './components/TalkToYourData'; // Assuming this component exists

export default function Home() {
	// State to track which view is active ('data' or 'chat')
	const [activeView, setActiveView] = useState<'data' | 'chat'>('data');

	return (
		<div className="flex w-full bg-gray-100 min-h-screen">
			{/* Pass the state and setter to the Sidebar */}
			<Sidebar
				activeView={activeView}
				setActiveView={setActiveView}
			/>

			{/* Render the active component based on the state */}
			{activeView === 'data' ? <DataGeneration /> : <TalkToYourData />}
		</div>
	);
}
