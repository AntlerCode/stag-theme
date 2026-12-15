// Builds every Stag variant from themes/stag-dark.json, the only theme file edited by hand:
//   Stag Dark High Vis Brackets   = Stag Dark with the high-vis bracket colors
//   Stag Light                    = Stag Dark made light and WCAG AA compliant
//   Stag Light High Vis Brackets  = Stag Light with the high-vis bracket colors
// Run after every change to stag-dark.json:  bun run build

const SOURCE = "themes/stag-dark.json";

// High Vis: the main theme's three bracket colors (orange, purple, green), repeated from level 4
// like VS Code's own themes, pushed to the most vivid version of each hue.
const orange = "#FF8A00";
const purple = "#E066FF";
const green = "#00FF6A";
const highVisLevels = [orange, purple, green];
const highVisUnexpected = "#FF3B3B";

// Light: background colors only. Shadow becomes bone; the greys derived from shadow become
// bone-tinted steps. Only keys that are backgrounds change; any transparency is kept.
const lightBackgrounds: Record<string, string> = {
	"1A1A1B": "FAF7F2", // shadow -> bone
	"242426": "F0ECE4",
	"2F2F32": "E6E1D8",
	"3B3B3F": "D9D3C8",
	"4D4D52": "C7C0B3",
};

// Light: everything is WCAG AA on bone. Text is at least 4.5:1, measured on the line highlight
// (#F6F3ED) so it also holds on the current line; icons, cursor and borders at least 3:1.

// UI text greys (keys named "...foreground" in the colors section only).
const lightForegrounds: Record<string, string> = {
	D0D3CF: "2F2F32", // main UI text, 12.5:1
	"9A9C98": "5E605C", // inactive tabs and icons, 5.9:1
	"7D8A8C": "6B6D69", // unfocused tabs, inlay hints, 4.9:1
	"3B3B3F": "6E6E6B", // line numbers, 4.6:1
	"4D4D52": "6E6E6B", // ignored files, 4.6:1
	FAF7F2: "1A1A1B", // activity bar icon on hover: bone in dark, shadow in light
};

// Syntax colors, swapped everywhere in the file (code, Explorer git colors, terminal, brackets...).
// Darkened to 4.6:1. Gold, orange and sand are moved apart by hue, because at this darkness they
// would all turn the same brown. Ember (6.1:1) and copper stay as they are.
const lightSyntax: Record<string, string> = {
	F2B43C: "7F6D00", // gold -> olive gold
	FFA24A: "BA4C00", // orange -> burnt orange
	D9BE8E: "7F6A52", // sand -> taupe
	"6FC3C7": "1C797D", // teal
	C9A0DC: "865F97", // purple
	"4A9E5C": "267D3D", // green
	"7F9CF5": "5069BE", // blue
	"9A9C98": "6E6E6B", // punctuation grey (neutral, so string quotes don't blend into sand)
	"7D8A8C": "5A7180", // comments (cooler than punctuation)
	D0D3CF: "2F2F32", // unscoped text
};

// Copper is only 3.5:1 on bone: fine for icons and borders, too faint for text, and copper itself is
// never adjusted. So where dark uses copper as text, light uses shadow.
const lightCopperText = [
	"list.activeSelectionForeground",
	"list.highlightForeground",
	"list.focusHighlightForeground",
	"editorSuggestWidget.highlightForeground",
	"editorSuggestWidget.focusHighlightForeground",
	"editorLink.activeForeground",
	"textLink.foreground",
	"textLink.activeForeground",
	"notificationLink.foreground",
	"pickerGroup.foreground",
	"menu.selectionForeground",
	"editorLineNumber.activeForeground",
];

// Other light-only fixes, found by the contrast audit (translucent or too-light text).
const lightKeys: Record<string, string> = {
	"input.placeholderForeground": "#6E6E6B",
	"editorCodeLens.foreground": "#5E605C",
	"editorBracketHighlight.unexpectedBracket.foreground": "#9E3A3E",
	"tab.unfocusedInactiveForeground": "#5E605C",
	"gitlens.trailingLineForegroundColor": "#6B6D69",
	"statusBar.debuggingForeground": "#FAF7F2", // bone on ember 6.3:1 (shadow on ember is 2.6:1)
};

// High Vis Light brackets. On a light background bright means faint, so "high vis" here means
// darker and saturated: the same three colors at 7.5:1, clearly heavier than the code (4.6:1).
// Unexpected brackets stay ember.
const highVisLight = { levels: ["#873300", "#7D00B3", "#005B05"], unexpected: "#9E3A3E" };

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Edit the text instead of re-serializing, so the layout stays identical to the source.
function replaceOnce(text: string, pattern: RegExp, value: string, label: string) {
	const matches = text.match(new RegExp(pattern.source, "g"));
	if (matches?.length !== 1) {
		throw new Error(`Expected exactly one "${label}", found ${matches?.length ?? 0}`);
	}
	return text.replace(pattern, value);
}

function rename(text: string, name: string) {
	return replaceOnce(text, /"name": "Stag Dark"/, `"name": "${name}"`, "theme name");
}

function setKey(text: string, key: string, color: string) {
	return replaceOnce(text, new RegExp(`"${escape(key)}": "#[0-9A-Fa-f]+"`), `"${key}": "${color}"`, key);
}

function highVis(text: string, levels = highVisLevels, unexpected = highVisUnexpected) {
	text = setKey(text, "editorBracketHighlight.unexpectedBracket.foreground", unexpected);
	[...levels, ...levels].slice(0, 6).forEach((color, i) => {
		text = setKey(text, `editorBracketHighlight.foreground${i + 1}`, color);
		text = setKey(text, `editorBracketPairGuide.activeBackground${i + 1}`, color);
	});
	return text;
}

// Swaps colors of keys whose name matches keyPart, keeping any transparency suffix.
function swapColors(text: string, keyPart: string, table: Record<string, string>) {
	const pattern = new RegExp(`("[^"]*${keyPart}[^"]*": "#)([0-9A-Fa-f]{6})([0-9A-Fa-f]{0,2}")`, "g");
	return text.replace(pattern, (match, start, rgb, rest) => {
		const swap = table[rgb.toUpperCase()];
		return swap ? start + swap + rest : match;
	});
}

function light(text: string) {
	text = replaceOnce(text, /"type": "dark"/, `"type": "light"`, "theme type");
	// Backgrounds and UI text greys: only the "colors" section (VS Code UI).
	const start = text.indexOf('\t"colors": {');
	const end = text.indexOf('\t"semanticTokenColors": {');
	if (start < 0 || end < start) throw new Error("Expected colors before semanticTokenColors");
	let colors = text.slice(start, end);
	colors = swapColors(colors, "[Bb]ackground", lightBackgrounds);
	colors = swapColors(colors, "[Ff]oreground", lightForegrounds);
	for (const key of lightCopperText) colors = setKey(colors, key, "#1A1A1B");
	for (const [key, color] of Object.entries(lightKeys)) colors = setKey(colors, key, color);
	text = text.slice(0, start) + colors + text.slice(end);
	// Syntax colors everywhere, keeping any transparency suffix.
	return text.replace(/"#([0-9A-Fa-f]{6})([0-9A-Fa-f]{0,2})"/g, (match, rgb, alpha) => {
		const swap = lightSyntax[rgb.toUpperCase()];
		return swap ? `"#${swap}${alpha}"` : match;
	});
}

async function write(path: string, text: string) {
	JSON.parse(text); // fail loudly rather than write broken JSON
	await Bun.write(path, text);
	console.log(`Wrote ${path}`);
}

const dark = await Bun.file(SOURCE).text();
const lightText = light(dark);
await write("themes/stag-dark-high-vis-brackets.json", highVis(rename(dark, "Stag Dark High Vis Brackets")));
await write("themes/stag-light.json", rename(lightText, "Stag Light"));
await write(
	"themes/stag-light-high-vis-brackets.json",
	highVis(rename(lightText, "Stag Light High Vis Brackets"), highVisLight.levels, highVisLight.unexpected),
);
