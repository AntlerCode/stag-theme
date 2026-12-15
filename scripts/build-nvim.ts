// Builds the Neovim colorscheme (stag.nvim) into extras/nvim/ from the four VS Code themes.
// Hand-written Lua lives in scripts/nvim/; this adds lua/stag/palettes.lua and colors/*.lua.
// Run with every build:  bun run build
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { darkGreys, darkSyntax, lightBackgrounds, lightSyntax } from "./palette";

const OUT = "extras/nvim";

const variants = [
	{ id: "dark", scheme: "stag", file: "themes/stag-dark.json", light: false },
	{ id: "dark-high-vis", scheme: "stag-high-vis", file: "themes/stag-dark-high-vis-brackets.json", light: false },
	{ id: "light", scheme: "stag-light", file: "themes/stag-light.json", light: true },
	{ id: "light-high-vis", scheme: "stag-light-high-vis", file: "themes/stag-light-high-vis-brackets.json", light: true },
];

const SHADOW = "#1A1A1B";
const BONE = "#FAF7F2";
const COPPER = "#B87333";

const up = (h: string) => h.toUpperCase();

function blend(over: string, under: string) {
	if (over.length === 7) return up(over);
	const a = parseInt(over.slice(7, 9), 16) / 255;
	const ch = (i: number) =>
		Math.round(parseInt(over.slice(i, i + 2), 16) * a + parseInt(under.slice(i, i + 2), 16) * (1 - a));
	return up(`#${[1, 3, 5].map((i) => ch(i).toString(16).padStart(2, "0")).join("")}`);
}

function luminance(hex: string) {
	const [r, g, b] = [1, 3, 5].map((i) => {
		const v = parseInt(hex.slice(i, i + 2), 16) / 255;
		return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (a: string, b: string) => {
	const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (hi + 0.05) / (lo + 0.05);
};
// Shadow or bone, whichever reads better on `bg`.
const onColor = (bg: string) => (contrast(SHADOW, bg) >= contrast(BONE, bg) ? SHADOW : BONE);

async function palette(v: (typeof variants)[number]) {
	const theme = await Bun.file(v.file).json();
	const c: Record<string, string> = theme.colors;
	const key = (k: string) => {
		if (!c[k]) throw new Error(`${v.file}: missing ${k}`);
		return up(c[k]);
	};
	const role = (hex: string) => (v.light ? `#${lightSyntax[hex.slice(1).toUpperCase()] ?? hex.slice(1)}` : hex);
	const grey = (hex: string) => (v.light ? `#${lightBackgrounds[hex.slice(1).toUpperCase()]}` : hex);

	const bg = key("editor.background");
	const roles = Object.fromEntries(Object.entries(darkSyntax).map(([name, hex]) => [name, up(role(hex))]));
	const [g1, g2, g3, g4] = darkGreys.map((g) => up(grey(g)));

	const p: Record<string, unknown> = {
		mode: v.light ? "light" : "dark",
		bg,
		bg_float: g1,
		bg_line: blend(key("editor.lineHighlightBackground"), bg),
		bg_visual: blend(key("editor.selectionBackground"), bg),
		bg_search: blend(`${COPPER}40`, bg),
		bg_match: blend(key("editorBracketMatch.background"), bg),
		g1,
		g2,
		g3,
		g4,
		border: g3,
		fg: key("editor.foreground"),
		fg_dim: key("tab.inactiveForeground"),
		fg_faint: key("editorInlayHint.foreground"),
		line_nr: key("editorLineNumber.foreground"),
		line_nr_active: key("editorLineNumber.activeForeground"),
		copper: COPPER,
		// Copper as text: copper in dark, shadow in light (copper text fails WCAG AA on bone).
		copper_text: key("list.highlightForeground"),
		on_copper: SHADOW,
		cursor: key("editorCursor.foreground"),
		...roles,
		error: key("editorError.foreground"),
		warn: key("editorWarning.foreground"),
		info: key("editorInfo.foreground"),
		hint: roles.teal,
		git_add: key("editorGutter.addedBackground"),
		git_change: key("editorGutter.modifiedBackground"),
		git_delete: key("editorGutter.deletedBackground"),
		diff_add: blend(`${roles.green}26`, bg),
		diff_delete: blend(`${roles.ember}26`, bg),
		diff_change: blend(`${roles.teal}1A`, bg),
		diff_text: blend(`${roles.teal}40`, bg),
		bracket1: key("editorBracketHighlight.foreground1"),
		bracket2: key("editorBracketHighlight.foreground2"),
		bracket3: key("editorBracketHighlight.foreground3"),
		unexpected: key("editorBracketHighlight.unexpectedBracket.foreground"),
		// ANSI 0-15: black, red, green, yellow, blue, magenta, cyan, white, then the bright ones.
		terminal: ["", "Bright"].flatMap((bright) =>
			["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"].map((n) =>
				key(`terminal.ansi${bright}${n}`),
			),
		),
	};
	p.on = Object.fromEntries(
		["copper", "green", "purple", "ember", "gold", "teal"].map((n) => [n, onColor(n === "copper" ? COPPER : roles[n])]),
	);
	return p;
}

const lua = (value: unknown, indent = "\t"): string => {
	if (typeof value === "string") return `"${value}"`;
	if (Array.isArray(value)) return `{ ${value.map((x) => lua(x)).join(", ")} }`;
	const entries = Object.entries(value as Record<string, unknown>).map(
		([k, x]) => `${indent}${/^[a-z_][a-z0-9_]*$/.test(k) ? k : `["${k}"]`} = ${lua(x, `${indent}\t`)},`,
	);
	return `{\n${entries.join("\n")}\n${indent.slice(1)}}`;
};

rmSync(OUT, { recursive: true, force: true });
mkdirSync(`${OUT}/colors`, { recursive: true });
cpSync("scripts/nvim", OUT, { recursive: true });
cpSync("LICENSE", `${OUT}/LICENSE`);

const palettes: Record<string, unknown> = {};
for (const v of variants) {
	palettes[v.id] = await palette(v);
	await Bun.write(`${OUT}/colors/${v.scheme}.lua`, `require("stag").load("${v.id}")\n`);
}
await Bun.write(
	`${OUT}/lua/stag/palettes.lua`,
	`-- Generated from the Stag Theme for VS Code (https://github.com/AntlerCode/stag-theme), do not edit.\nreturn ${lua(palettes)}\n`,
);
console.log(`Wrote ${OUT} (${variants.map((v) => v.scheme).join(", ")})`);
