// Builds the Stag Dark ports for other tools into extras/, from themes/stag-dark.json.
// The terminal colors are exactly the VS Code terminal's, so a terminal outside VS Code looks the same.
// Run with every build:  bun run build

const theme = await Bun.file("themes/stag-dark.json").json();
const c: Record<string, string> = theme.colors;
const NAME = "Stag Dark";

const hex = (key: string) => {
	const v = c[key];
	if (!v || !/^#[0-9A-Fa-f]{6}$/.test(v)) throw new Error(`Expected a solid color for ${key}, got ${v}`);
	return v.toUpperCase();
};

// Terminals need a solid selection color: blend VS Code's translucent copper onto the background.
function blend(over: string, under: string) {
	const a = parseInt(over.slice(7, 9), 16) / 255;
	const ch = (i: number) =>
		Math.round(parseInt(over.slice(i, i + 2), 16) * a + parseInt(under.slice(i, i + 2), 16) * (1 - a));
	return `#${[1, 3, 5].map((i) => ch(i).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

const background = hex("terminal.background");
const t = {
	background,
	foreground: hex("terminal.foreground"),
	cursor: hex("editorCursor.foreground"),
	cursorText: background,
	selection: blend(c["editor.selectionBackground"], background),
	selectionText: hex("terminal.foreground"),
	// ANSI 0-15 in the usual order: black, red, green, yellow, blue, magenta, cyan, white, then bright.
	ansi: ["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"].map((n) => hex(`terminal.ansi${n}`)),
	bright: ["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"].map((n) =>
		hex(`terminal.ansiBright${n}`),
	),
};
const palette = [...t.ansi, ...t.bright];
const header = (comment: string) =>
	`${comment} ${NAME}, part of Stag Theme by AntlerCode (https://github.com/AntlerCode/stag-theme)\n${comment} Generated from themes/stag-dark.json, do not edit by hand.\n`;

const files: Record<string, string> = {};

files["ghostty/stag-dark"] = `${header("#")}
background = ${t.background}
foreground = ${t.foreground}
cursor-color = ${t.cursor}
cursor-text = ${t.cursorText}
selection-background = ${t.selection}
selection-foreground = ${t.selectionText}
${palette.map((p, i) => `palette = ${i}=${p}`).join("\n")}
`;

files["kitty/stag-dark.conf"] = `${header("#")}
background ${t.background}
foreground ${t.foreground}
cursor ${t.cursor}
cursor_text_color ${t.cursorText}
selection_background ${t.selection}
selection_foreground ${t.selectionText}
${palette.map((p, i) => `color${i} ${p}`).join("\n")}
`;

const tomlColors = (names: string[], colors: string[]) =>
	names.map((n, i) => `${n} = "${colors[i]}"`).join("\n");
const ansiNames = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];

files["alacritty/stag-dark.toml"] = `${header("#")}
[colors.primary]
background = "${t.background}"
foreground = "${t.foreground}"

[colors.cursor]
cursor = "${t.cursor}"
text = "${t.cursorText}"

[colors.selection]
background = "${t.selection}"
text = "${t.selectionText}"

[colors.normal]
${tomlColors(ansiNames, t.ansi)}

[colors.bright]
${tomlColors(ansiNames, t.bright)}
`;

files["wezterm/stag-dark.toml"] = `${header("#")}
[colors]
background = "${t.background}"
foreground = "${t.foreground}"
cursor_bg = "${t.cursor}"
cursor_border = "${t.cursor}"
cursor_fg = "${t.cursorText}"
selection_bg = "${t.selection}"
selection_fg = "${t.selectionText}"
ansi = [${t.ansi.map((x) => `"${x}"`).join(", ")}]
brights = [${t.bright.map((x) => `"${x}"`).join(", ")}]

[metadata]
name = "${NAME}"
author = "AntlerCode"
origin_url = "https://github.com/AntlerCode/stag-theme"
`;

const wtNames = ["black", "red", "green", "yellow", "blue", "purple", "cyan", "white"];
const wt: Record<string, string> = {
	name: NAME,
	background: t.background,
	foreground: t.foreground,
	cursorColor: t.cursor,
	selectionBackground: t.selection,
};
wtNames.forEach((n, i) => {
	wt[n] = t.ansi[i];
	wt[`bright${n[0].toUpperCase()}${n.slice(1)}`] = t.bright[i];
});
files["windows-terminal/stag-dark.json"] = `${JSON.stringify(wt, null, 2)}\n`;

// Ptyxis switches between [Light] and [Dark] with the system style; Stag Dark is used for both.
const ptyxisSection = (section: string) => `[${section}]
Background=${t.background}
Foreground=${t.foreground}
Cursor=${t.cursor}
${palette.map((p, i) => `Color${i}=${p}`).join("\n")}
`;
files["ptyxis/stag-dark.palette"] = `${header("#")}
[Palette]
Name=${NAME}

${ptyxisSection("Light")}
${ptyxisSection("Dark")}`;

// iTerm2 (.itermcolors), also the format for the iTerm2-Color-Schemes collection.
const plistColor = (key: string, color: string) => {
	const [r, g, b] = [1, 3, 5].map((i) => (parseInt(color.slice(i, i + 2), 16) / 255).toFixed(6));
	return `\t<key>${key}</key>
\t<dict>
\t\t<key>Alpha Component</key>
\t\t<real>1</real>
\t\t<key>Blue Component</key>
\t\t<real>${b}</real>
\t\t<key>Color Space</key>
\t\t<string>sRGB</string>
\t\t<key>Green Component</key>
\t\t<real>${g}</real>
\t\t<key>Red Component</key>
\t\t<real>${r}</real>
\t</dict>`;
};
const iterm: [string, string][] = [
	...palette.map((p, i) => [`Ansi ${i} Color`, p] as [string, string]),
	["Background Color", t.background],
	["Bold Color", t.foreground],
	["Cursor Color", t.cursor],
	["Cursor Text Color", t.cursorText],
	["Foreground Color", t.foreground],
	["Selected Text Color", t.selectionText],
	["Selection Color", t.selection],
];
files["iterm2/Stag Dark.itermcolors"] = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
${iterm.map(([k, v]) => plistColor(k, v)).join("\n")}
</dict>
</plist>
`;

// Source format of the iTerm2-Color-Schemes collection (Gogh-based YAML), which generates Stag Dark
// for 30+ terminals and puts it in Ghostty's and WezTerm's built-in theme lists.
files["iterm2-color-schemes/Stag Dark.yml"] = `---
name: '${NAME}'
author: 'AntlerCode (https://github.com/AntlerCode/stag-theme)'
variant: 'dark'

${palette.map((p, i) => `color_${String(i + 1).padStart(2, "0")}: '${p}'`).join("\n")}

background: '${t.background}'
foreground: '${t.foreground}'
bold: '${t.foreground}'
cursor: '${t.cursor}'
cursor_text: '${t.cursorText}'
selection: '${t.selection}'
selection_text: '${t.selectionText}'
`;

for (const [path, text] of Object.entries(files)) {
	await Bun.write(`extras/${path}`, text);
	console.log(`Wrote extras/${path}`);
}
