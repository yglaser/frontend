import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Data Assistant',
	description: 'AI Data Assistant Dashboard',
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<head>
				<script
					dangerouslySetInnerHTML={{
						__html: `
              document.addEventListener("DOMContentLoaded", () => {
                document.documentElement.classList.remove("dark");
                document.body.classList.remove("dark");
              });
            `,
					}}
				/>
			</head>
			<body className="flex min-h-screen bg-gray-50 text-gray-900 antialiased">
				{children}
			</body>
		</html>
	);
}
