import { createFileRoute } from "@tanstack/react-router";
import { spring, stagger } from "motion";
import { animate } from "motion/mini";
import { type ChangeEvent, type ToggleEvent, useEffect, useRef } from "react";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<div className="page-wrap flex min-h-svh flex-col">
			<header
				id="top"
				className="flex items-center justify-between py-5 sm:py-7"
			>
				<div className="flex items-center gap-2 text-xl font-extrabold tracking-tight sm:text-2xl">
					<img
						src="/favicon.ico"
						alt=""
						width="36"
						height="36"
						className="size-8 sm:size-9"
					/>
					keywnk
				</div>
				<Platforms />
			</header>
			<main className="pt-9 pb-12 text-center">
				<h1 className="rise-in text-[clamp(3.25rem,13vw,4.5rem)] leading-[1.15] font-extrabold tracking-tight text-(--accent)">
					keywnk
				</h1>
				<p className="mt-5 text-lg leading-relaxed font-bold text-balance sm:text-xl">
					A keyboard launcher and an ADE in one app.
				</p>
				<p className="mt-2 text-base leading-loose text-balance text-(--sea-ink-soft) max-[360px]:text-sm">
					Press <Shortcut /> to launch apps, find files, or hand a task to a
					coding agent.
				</p>
				<Preview />
			</main>
			<footer className="mt-auto flex items-center justify-between border-t border-(--line) py-5 text-sm text-(--sea-ink-soft)">
				<p>© {new Date().getFullYear()} keywnk</p>
				<a href="#top" className="nav-link gap-1.5 py-2 font-semibold">
					Back to top
					<svg
						aria-hidden="true"
						width="16"
						height="16"
						viewBox="0 0 16 16"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path d="M8 13V3m-5 5 5-5 5 5" />
					</svg>
				</a>
			</footer>
		</div>
	);
}

function prefersReducedMotion() {
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function pressKeys(shortcut: HTMLSpanElement, delay = 0) {
	if (prefersReducedMotion()) return;

	const pressed = "translateY(2px) scale(0.96)";
	return animate(
		shortcut.querySelectorAll("kbd"),
		{
			transform: ["none", pressed, pressed, "none"],
			backgroundColor: [
				"var(--surface-strong)",
				"var(--hero-a)",
				"var(--hero-a)",
				"var(--surface-strong)",
			],
		},
		{
			duration: 0.44,
			times: [0, 0.25, 0.55, 1],
			delay: stagger(0.09, { startDelay: delay }),
		},
	);
}

function Shortcut() {
	const shortcut = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		if (!shortcut.current) return;
		const press = pressKeys(shortcut.current, 0.5);
		return () => press?.cancel();
	}, []);

	return (
		<span
			ref={shortcut}
			className="whitespace-nowrap"
			onPointerEnter={(event) => pressKeys(event.currentTarget)}
		>
			<kbd>Alt</kbd> + <kbd>Space</kbd>
		</span>
	);
}

function switchPreview(event: ChangeEvent<HTMLInputElement>) {
	if (prefersReducedMotion()) return;

	const current = event.currentTarget.closest("label");
	const previous = current?.parentElement?.querySelector(
		"input:not(:checked) + .indicator",
	);
	const indicator = current?.querySelector(".indicator");
	if (!current || !previous || !indicator) return;

	// Measure the moving indicator so a quick reversal starts where it left off.
	const from = previous.getBoundingClientRect();
	const to = current.getBoundingClientRect();
	animate(
		indicator,
		{
			transform: [
				`translateX(${from.left - to.left}px) scaleX(${from.width / to.width})`,
				"none",
			],
		},
		{ type: spring, duration: 0.36, bounce: 0.1 },
	);
}

function enlargePreview(event: ToggleEvent<HTMLDivElement>) {
	if (event.newState !== "open" || prefersReducedMotion()) return;

	animate(
		event.currentTarget.querySelectorAll("img"),
		{
			transform: ["scale(0.92)", "none"],
			opacity: [0.3, 1],
		},
		{ type: spring, duration: 0.42, bounce: 0.22 },
	);
}

function Preview() {
	return (
		<fieldset className="preview mx-auto mt-7 min-w-0 max-w-[982px]">
			<legend className="sr-only">Choose a keywnk preview</legend>
			<div className="isolate inline-flex rounded-full border border-(--line) bg-(--surface) p-1">
				<label>
					<input
						className="sr-only"
						type="radio"
						name="preview"
						value="workspace"
						onChange={switchPreview}
						defaultChecked
					/>
					<span className="indicator" aria-hidden="true" />
					<svg aria-hidden="true" viewBox="0 0 20 20">
						<rect x="2" y="3" width="16" height="14" rx="2" />
						<path d="M7 3v14M10 7h5m-5 3h3" />
					</svg>
					Agent workspace
				</label>
				<label>
					<input
						className="sr-only"
						type="radio"
						name="preview"
						value="commands"
						onChange={switchPreview}
					/>
					<span className="indicator" aria-hidden="true" />
					<svg aria-hidden="true" viewBox="0 0 20 20">
						<path d="m3 5 5 5-5 5m7 0h7" />
					</svg>
					Launcher
				</label>
			</div>
			<button
				className="screenshot mt-7"
				type="button"
				popoverTarget="full-size"
				aria-label="Enlarge screenshot"
			>
				<Screenshots />
			</button>
			<div id="full-size" popover="auto" onBeforeToggle={enlargePreview}>
				<button
					type="button"
					popoverTarget="full-size"
					popoverTargetAction="hide"
					aria-label="Close preview"
				>
					<svg aria-hidden="true" viewBox="0 0 20 20">
						<path d="M4 4l12 12M4 16 16 4" />
					</svg>
				</button>
				<Screenshots />
			</div>
			<div className="mt-6 text-sm leading-loose text-balance text-(--sea-ink-soft)">
				<p className="workspace">
					Run coding agents in parallel, each in its own Git worktree. Review
					the changes before you merge.
				</p>
				<p className="commands">
					Pin your favorite commands or assign them shortcuts. Type <kbd>$</kbd>{" "}
					to send a task to an agent from any app.
				</p>
			</div>
		</fieldset>
	);
}

function Screenshots() {
	return (
		<>
			<picture className="workspace">
				<source
					media="(prefers-color-scheme: dark)"
					srcSet="/workspace-dark.png"
				/>
				<img
					width="960"
					height="640"
					src="/workspace.png"
					alt="A coding agent shows a TypeScript fix for duplicate commands and reports the regression test results"
				/>
			</picture>
			<picture className="commands">
				<source
					media="(prefers-color-scheme: dark)"
					srcSet="/commands-dark.png"
				/>
				<img
					width="960"
					height="640"
					src="/commands.png"
					alt="The keyboard launcher shows pinned apps, folders, and recent commands alongside a color preview"
				/>
			</picture>
		</>
	);
}

function Platforms() {
	return (
		<p className="flex items-center gap-2.5 text-xs font-semibold text-(--sea-ink-soft) sm:gap-5 sm:text-sm">
			<span className="sr-only">Supported platforms</span>
			<span className="flex items-center gap-2">
				<svg
					aria-hidden="true"
					width="16"
					height="16"
					viewBox="0 0 16 16"
					fill="currentColor"
				>
					<path d="M0 0h7.5v7.5H0zM8.5 0H16v7.5H8.5zM0 8.5h7.5V16H0zM8.5 8.5H16V16H8.5z" />
				</svg>
				Windows
			</span>
			<span aria-hidden="true" className="h-4 border-l border-(--line)" />
			<span className="flex items-center gap-2">
				<svg
					aria-hidden="true"
					width="19"
					height="19"
					viewBox="0 0 24 24"
					fill="currentColor"
				>
					<path d="M17.1 1c.1 1.3-.5 2.7-1.3 3.6-.9 1-2.2 1.8-3.5 1.7-.2-1.3.5-2.7 1.3-3.6C14.5 1.7 16 1 17.1 1ZM20.8 8.5c-3.6 2.1-3.2 7.1.6 8.7-.4 1.1-1 2.4-1.9 3.6-1 1.4-2 2.3-3.3 2.3-1.2 0-2-.8-3.6-.8s-2.5.8-3.7.8c-1.3 0-2.4-1.2-3.3-2.5C2.2 15.8 2 10.2 5.1 7.8c1.2-1 2.4-1.4 3.8-1.4s2.8.9 3.7.9c.8 0 2.5-1 4.2-1 1.6 0 3 .7 4 2.2Z" />
				</svg>
				macOS
			</span>
		</p>
	);
}
