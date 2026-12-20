import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import landingCss from "../landing.css?url";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{
				title: "keywnk — Agentic development environment and keyboard launcher",
			},
			{
				name: "description",
				content:
					"A keyboard launcher and an ADE in one app. Press Alt + Space to launch apps, find files, or send tasks to coding agents on Windows and macOS.",
			},
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{ rel: "stylesheet", href: landingCss },
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body>
				{children}
				<Scripts />
			</body>
		</html>
	);
}
