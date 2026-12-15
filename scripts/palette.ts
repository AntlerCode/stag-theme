// Shared color tables, used by build-variants.ts (VS Code) and build-nvim.ts (Neovim).

// Stag Dark's syntax colors by role (the same values as in themes/stag-dark.json).
export const darkSyntax = {
	text: "#D0D3CF",
	ember: "#9E3A3E",
	gold: "#F2B43C",
	teal: "#6FC3C7",
	purple: "#C9A0DC",
	orange: "#FFA24A",
	green: "#4A9E5C",
	sand: "#D9BE8E",
	blue: "#7F9CF5",
	grey: "#9A9C98",
	comment: "#7D8A8C",
};

// Greys derived from shadow, for panels, borders and inactive UI.
export const darkGreys = ["#242426", "#2F2F32", "#3B3B3F", "#4D4D52"];

// Light: background colors only. Shadow becomes bone; the greys derived from shadow become
// bone-tinted steps. Only keys that are backgrounds change; any transparency is kept.
export const lightBackgrounds: Record<string, string> = {
	"1A1A1B": "FAF7F2", // shadow -> bone
	"242426": "F0ECE4",
	"2F2F32": "E6E1D8",
	"3B3B3F": "D9D3C8",
	"4D4D52": "C7C0B3",
};

// Syntax colors, swapped everywhere in the file (code, Explorer git colors, terminal, brackets...).
// Darkened to 4.6:1. Gold, orange and sand are moved apart by hue, because at this darkness they
// would all turn the same brown. Ember (6.1:1) and copper stay as they are.
export const lightSyntax: Record<string, string> = {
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
