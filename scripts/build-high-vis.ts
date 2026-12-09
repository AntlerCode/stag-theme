// Builds themes/stag-dark-high-vis-brackets.json from themes/stag-dark.json.
// Only the theme name and the bracket colors differ; everything else is copied as-is.
// Run after every change to stag-dark.json:  bun scripts/build-high-vis.ts

const SOURCE = "themes/stag-dark.json";
const TARGET = "themes/stag-dark-high-vis-brackets.json";
const NAME = "Stag Dark High Vis Brackets";

// Bracket colors by nesting level 1-6.
const levels = ["#FF3DCB", "#B8FF5C", "#3EE8FF", "#FF3DCB", "#4D8DFF", "#B8FF5C"];
const unexpected = "#FF3B3B";

const overrides: Record<string, string> = {
	"editorBracketHighlight.unexpectedBracket.foreground": unexpected,
};
levels.forEach((color, i) => {
	overrides[`editorBracketHighlight.foreground${i + 1}`] = color;
	overrides[`editorBracketPairGuide.activeBackground${i + 1}`] = color;
});

let text = await Bun.file(SOURCE).text();

// Edit the text instead of re-serializing, so the layout stays identical to the source.
const replaceOnce = (pattern: RegExp, value: string, label: string) => {
	const matches = text.match(new RegExp(pattern.source, "g"));
	if (matches?.length !== 1) {
		throw new Error(`Expected exactly one "${label}" in ${SOURCE}, found ${matches?.length ?? 0}`);
	}
	text = text.replace(pattern, value);
};

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

replaceOnce(/"name": "Stag Dark"/, `"name": "${NAME}"`, "theme name");
for (const [key, color] of Object.entries(overrides)) {
	replaceOnce(new RegExp(`"${escape(key)}": "#[0-9A-Fa-f]+"`), `"${key}": "${color}"`, key);
}

JSON.parse(text); // fail loudly rather than write broken JSON
await Bun.write(TARGET, text);
console.log(`Wrote ${TARGET}`);
