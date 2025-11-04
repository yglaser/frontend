import Sidebar from './components/Sidebar';
import ParameterSlider from './components/ParameterSlider';
import DataTable from './components/DataTable';
import UploadButton from './components/UploadButton';
import DataGeneration from './components/DataGeneration';

export default function Home() {
	return (
		<div className="flex w-full bg-gray-100">
			<Sidebar />
			<DataGeneration />
		</div>
	);
}
