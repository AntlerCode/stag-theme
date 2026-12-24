// Builds the JetBrains theme plugin (IntelliJ IDEA, GoLand, WebStorm, PyCharm...) into
// extras/jetbrains/ from the four VS Code themes. Each version is a UI theme (.theme.json) plus an
// editor color scheme (.xml); plugin.xml lists them. The installable plugin is
// extras/jetbrains/build/stag-theme-jetbrains-<version>.jar (not committed), plus a copy without the
// version (stag-theme-jetbrains.jar) to link into a local IDE's plugins folder for testing.
// Run with every build:  bun run build
import { mkdirSync, rmSync } from "node:fs";
import {
	darkGreys,
	darkSyntax,
	lightBackgrounds,
	lightSyntax,
} from "./palette";

const OUT = "extras/jetbrains";
const RES = `${OUT}/src`;

const variants = [
	{
		id: "stag-dark",
		name: "Stag Dark",
		file: "themes/stag-dark.json",
		light: false,
	},
	{
		id: "stag-dark-high-vis-brackets",
		name: "Stag Dark High Vis Brackets",
		file: "themes/stag-dark-high-vis-brackets.json",
		light: false,
	},
	{
		id: "stag-light",
		name: "Stag Light",
		file: "themes/stag-light.json",
		light: true,
	},
	{
		id: "stag-light-high-vis-brackets",
		name: "Stag Light High Vis Brackets",
		file: "themes/stag-light-high-vis-brackets.json",
		light: true,
	},
];

const SHADOW = "#1A1A1B";
const BONE = "#FAF7F2";
const COPPER = "#B87333";

const up = (h: string) => h.toUpperCase();
const bare = (h: string) => up(h).slice(1, 7);

// An #RRGGBBAA color laid solid on `under` (JetBrains editor schemes have no transparency).
function blend(over: string, under: string) {
	if (over.length === 7) return up(over);
	const a = parseInt(over.slice(7, 9), 16) / 255;
	const ch = (i: number) =>
		Math.round(
			parseInt(over.slice(i, i + 2), 16) * a +
				parseInt(under.slice(i, i + 2), 16) * (1 - a),
		);
	return up(
		`#${[1, 3, 5].map((i) => ch(i).toString(16).padStart(2, "0")).join("")}`,
	);
}

type V = (typeof variants)[number];

async function load(v: V) {
	const theme = await Bun.file(v.file).json();
	const c: Record<string, string> = theme.colors;
	const key = (k: string) => {
		if (!c[k]) throw new Error(`${v.file}: missing ${k}`);
		return up(c[k]);
	};
	const role = (hex: string) =>
		v.light ? `#${lightSyntax[bare(hex)] ?? bare(hex)}` : up(hex);
	const grey = (hex: string) =>
		v.light ? `#${lightBackgrounds[bare(hex)]}` : up(hex);
	const s = Object.fromEntries(
		Object.entries(darkSyntax).map(([n, h]) => [n, role(h)]),
	) as Record<keyof typeof darkSyntax, string>;
	const [g1, g2, g3, g4] = darkGreys.map(grey);
	const bg = key("editor.background");
	return {
		key,
		bg,
		s,
		g1,
		g2,
		g3,
		g4,
		fg: key("editor.foreground"),
		fgDim: key("tab.inactiveForeground"),
		// Copper as text: copper in dark, shadow in light (copper text fails WCAG AA on bone).
		copperText: key("list.highlightForeground"),
		onCopper: SHADOW,
		brackets: [1, 2, 3].map((i) =>
			key(`editorBracketHighlight.foreground${i}`),
		),
		unexpected: key("editorBracketHighlight.unexpectedBracket.foreground"),
		solid: (k: string) => blend(key(k), bg),
		over: (hex: string, alpha: string) => blend(`${hex}${alpha}`, bg),
	};
}

// ---------- Editor color scheme (.xml) ----------

// The same attributes for a JavaScript key and its TypeScript twin.
const jsTs = (name: string, a: Attr) => ({
	[`JS.${name}`]: a,
	[`TS.${name}`]: a,
});

type Attr = {
	fg?: string;
	bg?: string;
	font?: "bold" | "italic" | "bold-italic";
	effect?: [string, Effect];
};
type Effect =
	"box" | "underline" | "wave" | "strike" | "bold-underline" | "dotted";
const EFFECT: Record<Effect, number> = {
	box: 0,
	underline: 1,
	wave: 2,
	strike: 3,
	"bold-underline": 4,
	dotted: 5,
};
const FONT = { bold: 1, italic: 2, "bold-italic": 3 };

function attrXml(name: string, a: Attr) {
	const o: string[] = [];
	if (a.fg) o.push(`<option name="FOREGROUND" value="${bare(a.fg)}"/>`);
	if (a.bg) o.push(`<option name="BACKGROUND" value="${bare(a.bg)}"/>`);
	if (a.font) o.push(`<option name="FONT_TYPE" value="${FONT[a.font]}"/>`);
	if (a.effect) {
		o.push(`<option name="EFFECT_COLOR" value="${bare(a.effect[0])}"/>`);
		o.push(`<option name="EFFECT_TYPE" value="${EFFECT[a.effect[1]]}"/>`);
	}
	return `    <option name="${name}">\n      <value>\n        ${o.join("\n        ")}\n      </value>\n    </option>`;
}

function scheme(v: V, p: Awaited<ReturnType<typeof load>>) {
	const { s, bg, g1, g2, g3, g4 } = p;
	const copperBg = (a: string) => p.over(COPPER, a);
	const sel = p.solid("editor.selectionBackground");
	const line = p.solid("editor.lineHighlightBackground");

	const colors: Record<string, string> = {
		CARET_COLOR: p.key("editorCursor.foreground"),
		CARET_ROW_COLOR: line,
		SELECTION_BACKGROUND: sel,
		LINE_NUMBERS_COLOR: p.key("editorLineNumber.foreground"),
		LINE_NUMBER_ON_CARET_ROW_COLOR: p.key("editorLineNumber.activeForeground"),
		GUTTER_BACKGROUND: bg,
		CONSOLE_BACKGROUND_KEY: bg,
		INDENT_GUIDE: g2,
		SELECTED_INDENT_GUIDE: g3,
		VISUAL_INDENT_GUIDE: g2,
		WHITESPACES: p.solid("editorWhitespace.foreground"),
		SOFT_WRAP_SIGN_COLOR: g3,
		RIGHT_MARGIN_COLOR: g2,
		METHOD_SEPARATORS_COLOR: g2,
		TEARLINE_COLOR: g2,
		SELECTED_TEARLINE_COLOR: g4,
		FOLDED_TEXT_BORDER_COLOR: g3,
		ADDED_LINES_COLOR: p.key("editorGutter.addedBackground"),
		MODIFIED_LINES_COLOR: p.key("editorGutter.modifiedBackground"),
		DELETED_LINES_COLOR: p.key("editorGutter.deletedBackground"),
		WHITESPACES_MODIFIED_LINES_COLOR: g4,
		IGNORED_ADDED_LINES_BORDER_COLOR: p.key("editorGutter.addedBackground"),
		IGNORED_MODIFIED_LINES_BORDER_COLOR: p.key(
			"editorGutter.modifiedBackground",
		),
		IGNORED_DELETED_LINES_BORDER_COLOR: p.key("editorGutter.deletedBackground"),
		ANNOTATIONS_COLOR: s.comment,
		ANNOTATIONS_LAST_COMMIT_COLOR: p.copperText,
		DOCUMENTATION_COLOR: g1,
		LOOKUP_COLOR: g1,
		NOTIFICATION_BACKGROUND: g1,
		ERROR_HINT: g1,
		INFORMATION_HINT: g1,
		QUESTION_HINT: g1,
		HINT_BORDER: g3,
		SCROLLBAR_THUMB_COLOR: g2,
		BREADCRUMBS_BORDER_COLOR: g2,
		PREVIEW_BACKGROUND: g1,
		READONLY_BACKGROUND: bg,
		READONLY_FRAGMENT_BACKGROUND: g1,
		TOOLTIP: g1,
		DIFF_SEPARATORS_BACKGROUND: g1,
	};

	const bracket = (i: number) => p.brackets[i % 3];
	const a: Record<string, Attr> = {
		TEXT: { fg: p.fg, bg },
		// Code inside a string (the shell in an npm script) keeps the plain background.
		INJECTED_LANGUAGE_FRAGMENT: { bg },

		// Syntax, by role. Most languages inherit these DEFAULT_ keys.
		DEFAULT_KEYWORD: { fg: s.ember },
		DEFAULT_IDENTIFIER: { fg: s.teal },
		DEFAULT_LOCAL_VARIABLE: { fg: s.teal },
		DEFAULT_REASSIGNED_LOCAL_VARIABLE: { fg: s.teal },
		DEFAULT_PARAMETER: { fg: s.teal },
		DEFAULT_REASSIGNED_PARAMETER: { fg: s.teal },
		DEFAULT_GLOBAL_VARIABLE: { fg: s.teal },
		DEFAULT_INSTANCE_FIELD: { fg: s.purple },
		DEFAULT_STATIC_FIELD: { fg: s.purple },
		DEFAULT_CONSTANT: { fg: s.orange },
		DEFAULT_NUMBER: { fg: s.orange },
		DEFAULT_STRING: { fg: s.sand },
		DEFAULT_VALID_STRING_ESCAPE: { fg: s.blue },
		DEFAULT_INVALID_STRING_ESCAPE: { fg: s.blue, effect: [s.ember, "wave"] },
		DEFAULT_FUNCTION_DECLARATION: { fg: s.gold },
		DEFAULT_FUNCTION_CALL: { fg: s.gold },
		DEFAULT_INSTANCE_METHOD: { fg: s.gold },
		DEFAULT_STATIC_METHOD: { fg: s.gold },
		DEFAULT_CLASS_NAME: { fg: s.gold },
		DEFAULT_CLASS_REFERENCE: { fg: s.gold },
		DEFAULT_INTERFACE_NAME: { fg: s.gold },
		DEFAULT_PREDEFINED_SYMBOL: { fg: s.gold },
		DEFAULT_METADATA: { fg: s.teal },
		DEFAULT_LABEL: { fg: s.purple },
		DEFAULT_LINE_COMMENT: { fg: s.comment, font: "italic" },
		DEFAULT_BLOCK_COMMENT: { fg: s.comment, font: "italic" },
		DEFAULT_DOC_COMMENT: { fg: s.comment, font: "italic" },
		DEFAULT_DOC_COMMENT_TAG: { fg: s.comment, font: "bold-italic" },
		DEFAULT_DOC_COMMENT_TAG_VALUE: { fg: s.teal, font: "italic" },
		DEFAULT_DOC_MARKUP: { fg: s.comment, font: "italic" },
		DEFAULT_OPERATION_SIGN: { fg: s.grey },
		DEFAULT_BRACES: { fg: s.grey },
		DEFAULT_BRACKETS: { fg: s.grey },
		DEFAULT_PARENTHS: { fg: s.grey },
		DEFAULT_COMMA: { fg: s.grey },
		DEFAULT_SEMICOLON: { fg: s.grey },
		DEFAULT_DOT: { fg: s.grey },
		DEFAULT_TAG: { fg: s.green },
		DEFAULT_ATTRIBUTE: { fg: s.gold },
		DEFAULT_ENTITY: { fg: s.orange },
		DEFAULT_TEMPLATE_LANGUAGE_COLOR: { fg: p.fg },

		// Markup.
		HTML_TAG: { fg: s.grey },
		HTML_TAG_NAME: { fg: s.green },
		HTML_ATTRIBUTE_NAME: { fg: s.gold },
		HTML_ATTRIBUTE_VALUE: { fg: s.sand },
		HTML_ENTITY_REFERENCE: { fg: s.orange },
		XML_TAG: { fg: s.grey },
		XML_TAG_NAME: { fg: s.green },
		XML_ATTRIBUTE_NAME: { fg: s.gold },
		XML_ATTRIBUTE_VALUE: { fg: s.sand },
		XML_ENTITY_REFERENCE: { fg: s.orange },
		XML_PROLOGUE: { fg: s.grey },

		// Key names are checked against IntelliJ 2026.3: JSON and CSS use a dot (JSON.PROPERTY_KEY).
		// JSON: Tibo's pick B (ember keys, gold literals).
		"JSON.PROPERTY_KEY": { fg: s.ember },
		"JSON.KEYWORD": { fg: s.gold },
		"JSON.NUMBER": { fg: s.orange },
		"JSON.STRING": { fg: s.sand },

		// YAML and TOML: keys purple.
		YAML_SCALAR_KEY: { fg: s.purple },
		YAML_SCALAR_VALUE: { fg: s.sand },
		// Plain (unquoted) values are YAML_TEXT; Darcula leaves them light grey.
		YAML_TEXT: { fg: s.sand },
		YAML_ANCHOR: { fg: s.blue },
		"org.toml.KEY": { fg: s.purple },

		// CSS.
		"CSS.IDENT": { fg: s.orange },
		"CSS.PROPERTY_NAME": { fg: s.purple },
		"CSS.PROPERTY_VALUE": { fg: s.orange },
		"CSS.TAG_NAME": { fg: s.blue },
		"CSS.CLASS_NAME": { fg: s.gold },
		"CSS.HASH": { fg: s.gold },
		"CSS.ATTRIBUTE_NAME": { fg: s.gold },
		"CSS.PSEUDO": { fg: s.green },
		"CSS.FUNCTION": { fg: s.gold },
		"CSS.NUMBER": { fg: s.orange },
		"CSS.UNIT": { fg: s.orange },
		"CSS.COLOR": { fg: s.orange },
		"CSS.KEYWORD": { fg: s.ember },
		"CSS.URL": { fg: s.sand },
		"CSS.IMPORTANT": { fg: s.ember },

		// Python (PyCharm, or the Python plugin). Key names checked against the plugin for 2026.3;
		// its own dark scheme sets BUILTIN_NAME, KEYWORD_ARGUMENT, PREDEFINED_*, SELF_PARAMETER, STRING.B.
		"PY.SELF_PARAMETER": { fg: s.blue },
		"PY.DECORATOR": { fg: s.gold },
		"PY.BUILTIN_NAME": { fg: s.gold },
		"PY.PREDEFINED_USAGE": { fg: s.gold },
		"PY.PREDEFINED_DEFINITION": { fg: s.gold },
		"PY.KEYWORD_ARGUMENT": { fg: s.teal },
		"PY.FUNC_DEFINITION": { fg: s.gold },
		"PY.NESTED_FUNC_DEFINITION": { fg: s.gold },
		"PY.CLASS_DEFINITION": { fg: s.gold },
		"PY.FUNCTION_CALL": { fg: s.gold },
		"PY.METHOD_CALL": { fg: s.gold },
		"PY.TYPE_PARAMETER": { fg: s.gold },
		"PY.ANNOTATION": { fg: s.gold },
		"PY.PARAMETER": { fg: s.teal },
		"PY.LOCAL_VARIABLE": { fg: s.teal },
		"PY.STRING.B": { fg: s.sand },
		"PY.STRING.U": { fg: s.sand },
		"PY.FSTRING_FRAGMENT_BRACES": { fg: s.grey },
		"PY.FSTRING_FRAGMENT_COLON": { fg: s.grey },
		"PY.FSTRING_FORMAT_SPEC_NUMBER": { fg: s.orange },

		// JavaScript / TypeScript. IntelliJ's own Darcula add-ons set several JS keys (locals grey,
		// globals purple), and TS inherits from JS, so every role is set here for both.
		...jsTs("LOCAL_VARIABLE", { fg: s.teal }),
		...jsTs("GLOBAL_VARIABLE", { fg: s.teal }),
		...jsTs("EXPORTED_VARIABLE", { fg: s.teal }),
		...jsTs("PARAMETER", { fg: s.teal }),
		...jsTs("INSTANCE_MEMBER_VARIABLE", { fg: s.purple }),
		...jsTs("STATIC_MEMBER_VARIABLE", { fg: s.purple }),
		...jsTs("LOCAL_FUNCTION", { fg: s.gold }),
		...jsTs("GLOBAL_FUNCTION", { fg: s.gold }),
		...jsTs("EXPORTED_FUNCTION", { fg: s.gold }),
		...jsTs("INSTANCE_MEMBER_FUNCTION", { fg: s.gold }),
		...jsTs("STATIC_MEMBER_FUNCTION", { fg: s.gold }),
		...jsTs("CLASS", { fg: s.gold }),
		...jsTs("EXPORTED_CLASS", { fg: s.gold }),
		...jsTs("FUNCTION_ARROW", { fg: s.ember }),
		...jsTs("REGEXP", { fg: s.blue }),
		...jsTs("DECORATOR", { fg: s.teal }),
		...jsTs("LABEL", { fg: s.purple }),
		"TS.INTERFACE": { fg: s.gold },
		"TS.PRIMITIVE.TYPES": { fg: s.gold },
		"TS.TYPE.ALIAS": { fg: s.gold },
		"TS.TYPE_PARAMETER": { fg: s.gold },
		"TS.TYPE_GUARD": { fg: s.ember },
		"JS.JSX_CLIENT_COMPONENT": { fg: s.green },
		HTML_CUSTOM_TAG_NAME: { fg: s.green },
		XML_CUSTOM_TAG_NAME: { fg: s.green },
		MATCHED_TAG_NAME: { bg: p.solid("editor.wordHighlightBackground") },

		// Regular expressions are blue as a whole, like in VS Code.
		"REGEXP.BRACES": { fg: s.blue },
		"REGEXP.BRACKETS": { fg: s.blue },
		"REGEXP.PARENTHS": { fg: s.blue },
		"REGEXP.CHAR_CLASS": { fg: s.blue },
		"REGEXP.ESC_CHARACTER": { fg: s.blue },
		"REGEXP.META": { fg: s.blue },
		"REGEXP.QUOTE_CHARACTER": { fg: s.blue },
		"REGEXP.REDUNDANT_ESCAPE": { fg: s.blue },
		"REGEXP.CHARACTER": { fg: s.blue },
		"REGEXP.QUANTIFIER": { fg: s.blue },

		// Java and Kotlin keys that Darcula sets itself.
		ANNOTATION_NAME_ATTRIBUTES: { fg: s.teal },
		ANNOTATION_ATTRIBUTE_NAME_ATTRIBUTES: { fg: s.teal },
		TYPE_PARAMETER_NAME_ATTRIBUTES: { fg: s.gold },
		IMPLICIT_ANONYMOUS_CLASS_PARAMETER_ATTRIBUTES: { fg: s.teal },
		KOTLIN_TYPE_PARAMETER: { fg: s.gold },
		KOTLIN_NAMED_ARGUMENT: { fg: s.teal },
		KOTLIN_CONTEXT_ARGUMENT: { fg: s.teal },
		KOTLIN_LABEL: { fg: s.purple },
		"PROPERTIES.KEY": { fg: s.purple },
		"PROPERTIES.KEY_VALUE_SEPARATOR": { fg: s.grey },
		"PROPERTIES.VALID_STRING_ESCAPE": { fg: s.blue },
		"PROPERTIES.INVALID_STRING_ESCAPE": {
			fg: s.blue,
			effect: [s.ember, "wave"],
		},

		// Go (GoLand, or the Go plugin). Key names checked against the plugin for 2026.3; its own dark
		// scheme sets the builtins, calls, METHOD_RECEIVER, PACKAGE, TYPE_REFERENCE and SHADOWING_VARIABLE.
		// Unlike the VS Code grammar, GoLand knows field access, so `t.Label` is purple here too.
		GO_BUILTIN_CONSTANT: { fg: s.orange },
		GO_BUILTIN_FUNCTION: { fg: s.gold },
		GO_BUILTIN_FUNCTION_CALL: { fg: s.gold },
		GO_BUILTIN_TYPE_REFERENCE: { fg: s.gold },
		GO_BUILTIN_VARIABLE: { fg: s.teal },
		GO_EXPORTED_FUNCTION: { fg: s.gold },
		GO_EXPORTED_FUNCTION_CALL: { fg: s.gold },
		GO_LOCAL_FUNCTION: { fg: s.gold },
		GO_LOCAL_FUNCTION_CALL: { fg: s.gold },
		GO_TYPE_REFERENCE: { fg: s.gold },
		GO_TYPE_SPECIFICATION: { fg: s.gold },
		GO_EXPORTED_INTERFACE_REFERENCE: { fg: s.gold },
		GO_EXPORTED_STRUCT_REFERENCE: { fg: s.gold },
		GO_LOCAL_INTERFACE_REFERENCE: { fg: s.gold },
		GO_LOCAL_STRUCT_REFERENCE: { fg: s.gold },
		GO_PACKAGE_EXPORTED_INTERFACE: { fg: s.gold },
		GO_PACKAGE_EXPORTED_STRUCT: { fg: s.gold },
		GO_PACKAGE_LOCAL_INTERFACE: { fg: s.gold },
		GO_PACKAGE_LOCAL_STRUCT: { fg: s.gold },
		GO_PACKAGE: { fg: s.teal },
		GO_METHOD_RECEIVER: { fg: s.teal },
		GO_FUNCTION_PARAMETER: { fg: s.teal },
		GO_LOCAL_VARIABLE: { fg: s.teal },
		GO_SCOPE_VARIABLE: { fg: s.teal },
		GO_SHADOWING_VARIABLE: { fg: s.teal },
		GO_PACKAGE_EXPORTED_VARIABLE: { fg: s.teal },
		GO_PACKAGE_LOCAL_VARIABLE: { fg: s.teal },
		GO_LOCAL_VARIABLE_CALL: { fg: s.gold },
		GO_PACKAGE_LOCAL_VARIABLE_CALL: { fg: s.gold },
		GO_LOCAL_CONSTANT: { fg: s.orange },
		GO_PACKAGE_EXPORTED_CONSTANT: { fg: s.orange },
		GO_PACKAGE_LOCAL_CONSTANT: { fg: s.orange },
		GO_STRUCT_EXPORTED_MEMBER: { fg: s.purple },
		GO_STRUCT_LOCAL_MEMBER: { fg: s.purple },
		GO_STRUCT_EXPORTED_MEMBER_CALL: { fg: s.gold },
		GO_STRUCT_LOCAL_MEMBER_CALL: { fg: s.gold },
		GO_LABEL: { fg: s.purple },
		// Struct tags (`json:"id"`) read as one string, like in VS Code.
		GO_TAG_KEY: { fg: s.sand },
		GO_TAG_COLON: { fg: s.sand },
		GO_TAG_VALUE: { fg: s.sand },
		GO_TAG_TEXT: { fg: s.sand },
		GO_COMMENT_REFERENCE: { fg: s.comment, font: "italic" },

		// C and C++ (CLion, or the C/C++ plugin). Key names checked against the plugin for 2026.3;
		// its own dark scheme leaves locals and fields light grey and built-in types ember.
		"OC.KEYWORD": { fg: s.ember },
		"OC.CONTROL_FLOW_KEYWORD": { fg: s.ember },
		"OC.CONTROL_TRANSFER_KEYWORD": { fg: s.ember },
		"OC.DIRECTIVE": { fg: s.ember },
		"OC.BUILTIN_TYPE_KEYWORD": { fg: s.gold },
		"OC.LOCAL_VARIABLE": { fg: s.teal },
		"OC.PARAMETER": { fg: s.teal },
		"OC.GLOBAL_VARIABLE": { fg: s.teal },
		"OC.EXTERN_VARIABLE": { fg: s.teal },
		"OC.MACRO_PARAMETER": { fg: s.teal },
		"OC.STRUCT_FIELD": { fg: s.purple },
		"OC.IVAR": { fg: s.purple },
		"OC.PROPERTY": { fg: s.purple },
		"OC.LABEL": { fg: s.purple },
		"OC.ENUM_CONST": { fg: s.orange },
		"OC.CONSTANT": { fg: s.orange },
		"OC.TEMPLATE_VALUE": { fg: s.orange },
		"OC.FUNCTION": { fg: s.gold },
		"OC.FUNCTION_DECLARATION": { fg: s.gold },
		"OC.METHOD_DECLARATION": { fg: s.gold },
		"OC.OVERLOADED_OPERATOR": { fg: s.gold },
		"OC.MACRONAME": { fg: s.gold },
		"OC.CLASS_REFERENCE": { fg: s.gold },
		"OC.STRUCT_LIKE": { fg: s.gold },
		"OC.TYPEDEF": { fg: s.gold },
		"OC.TEMPLATE_TYPE": { fg: s.gold },
		"OC.GENERIC_PARAMETER": { fg: s.gold },
		"OC.CONCEPT": { fg: s.gold },
		"OC.NAMESPACE_LIKE": { fg: s.gold },
		"OC.DEDUCTION_GUIDE": { fg: s.gold },
		"OC.SELFSUPERTHIS": { fg: s.blue },
		"OC.FORMAT_TOKEN": { fg: s.blue },
		"OC.VALID_STRING_ESCAPE": { fg: s.blue },
		"OC.HEADER_PATH": { fg: s.sand },
		"OC.STRING": { fg: s.sand },
		"OC.NUMBER": { fg: s.orange },
		"OC.LINE_COMMENT": { fg: s.comment, font: "italic" },
		"OC.BLOCK_COMMENT": { fg: s.comment, font: "italic" },

		// Plugin languages, checked by screenshot in IntelliJ IDEA 2026.3 (2026-12-22). Key names read
		// from each plugin; the ones their own dark schemes override are all set here.
		// PHP: constants and enum cases are values (orange), like in VS Code.
		PHP_CONSTANT: { fg: s.orange },
		PHP_VAR: { fg: s.teal },
		PHP_PARAMETER: { fg: s.teal },
		PHP_NAMED_ARGUMENT: { fg: s.teal },
		PHP_THIS_VAR: { fg: s.blue },
		PHP_EXEC_COMMAND_ID: { fg: s.sand },
		DOC_TEMPLATE_PARAMETER: { fg: s.gold },
		// Ruby: locals and parameters teal (were italic gold), `attr_reader`/`private`/`raise` ember.
		RUBY_KEYWORD: { fg: s.ember },
		RUBY_IDENTIFIER: { fg: s.teal },
		RUBY_LOCAL_VAR_ID: { fg: s.teal },
		RUBY_PARAMETER_ID: { fg: s.teal },
		RUBY_IVAR: { fg: s.teal },
		RUBY_CVAR: { fg: s.teal },
		RUBY_GVAR: { fg: s.teal },
		RUBY_NTH_REF: { fg: s.teal },
		RUBY_CONSTANT: { fg: s.gold },
		RUBY_CONSTANT_DEF_ID: { fg: s.gold },
		RUBY_CONSTANT_DECLARATION: { fg: s.gold },
		RUBY_METHOD_NAME: { fg: s.gold },
		RUBY_SPECIFIC_CALL: { fg: s.ember },
		RUBY_PRIVATE_CALL: { fg: s.ember },
		RUBY_PROTECTED_CALL: { fg: s.ember },
		RUBY_PUBLIC_CALL: { fg: s.ember },
		RUBY_REQUIRE_CALL: { fg: s.ember },
		RUBY_IMPORT_CALL: { fg: s.ember },
		RUBY_PARAMDEF_CALL: { fg: s.ember },
		RUBY_REQUIRE_ARG_CALL: { fg: s.sand },
		RUBY_SYMBOL: { fg: s.orange },
		RUBY_NUMBER: { fg: s.orange },
		RUBY_INTERPOLATED_STRING: { fg: s.sand },
		RUBY_HEREDOC_CONTENT: { fg: s.sand },
		RUBY_HEREDOC_ID: { fg: s.sand },
		RUBY_WORDS: { fg: s.sand },
		RUBY_ESCAPE_SEQUENCE: { fg: s.blue },
		RUBY_INVALID_ESCAPE_SEQUENCE: { fg: s.blue, effect: [s.ember, "wave"] },
		RUBY_REGEXP: { fg: s.blue },
		RUBY_HASH_ASSOC: { fg: s.grey },
		RUBY_OPERATION_SIGN: { fg: s.grey },
		RUBY_LINE_CONTINUATION: { fg: s.grey },
		RUBY_COMMENT: { fg: s.comment, font: "italic" },
		// Lua: `nil`/`true`/`false` orange, `self` blue, functions gold (were light grey).
		LUA_BUILTIN_CONSTANT: { fg: s.orange },
		LUA_CONSTANT: { fg: s.orange },
		LUA_SELF_PARAMETER: { fg: s.blue },
		LUA_IDENTIFIER: { fg: s.teal },
		LUA_LOCAL_VARIABLE: { fg: s.teal },
		LUA_GLOBAL_VARIABLE: { fg: s.teal },
		LUA_PARAMETER: { fg: s.teal },
		LUA_FUNCTION_CALL: { fg: s.gold },
		LUA_METHOD_CALL: { fg: s.gold },
		LUA_FUNCTION_DECLARATION: { fg: s.gold },
		LUA_METHOD_DECLARATION: { fg: s.gold },
		LUA_STATIC_METHOD: { fg: s.gold },
		LUA_TYPE_NAME: { fg: s.gold },
		LUA_KEYWORD: { fg: s.ember },
		LUA_CONTROL_FLOW_KEYWORD: { fg: s.ember },
		LUA_CONTROL_TRANSFER_KEYWORD: { fg: s.ember },
		// Elixir, Swift, SQL, Makefile: the values and names that stayed light grey.
		ELIXIR_BOOLEAN: { fg: s.orange },
		SWIFT_CONSTANT: { fg: s.orange },
		SWIFT_PARAMETER: { fg: s.teal },
		SWIFT_FUNCTION_CALL: { fg: s.gold },
		SWIFT_FUNCTION_DECLARATION: { fg: s.gold },
		SQL_TYPE: { fg: s.gold },
		MAKEFILE_VARIABLE: { fg: s.teal },
		MAKEFILE_FUNCTION: { fg: s.gold },

		// Keys found by comparing with Dracula, One Dark, Catppuccin and Gruvbox for JetBrains and
		// with IntelliJ's own Darcula scheme (2026-12-22): the ones Stag did not set yet.
		// Rust (RustRover, or the Rust plugin): fields purple, `self` blue, like VS Code.
		"org.rust.FUNCTION": { fg: s.gold },
		"org.rust.FUNCTION_CALL": { fg: s.gold },
		"org.rust.METHOD": { fg: s.gold },
		"org.rust.METHOD_CALL": { fg: s.gold },
		"org.rust.ASSOC_FUNCTION": { fg: s.gold },
		"org.rust.ASSOC_FUNCTION_CALL": { fg: s.gold },
		"org.rust.ASSOC_TRAIT_FUNCTION": { fg: s.gold },
		"org.rust.ASSOC_TRAIT_FUNCTION_CALL": { fg: s.gold },
		"org.rust.TRAIT_METHOD": { fg: s.gold },
		"org.rust.TRAIT_METHOD_CALL": { fg: s.gold },
		"org.rust.MACRO": { fg: s.gold },
		"org.rust.STRUCT": { fg: s.gold },
		"org.rust.ENUM": { fg: s.gold },
		"org.rust.TRAIT": { fg: s.gold },
		"org.rust.TYPE_ALIAS": { fg: s.gold },
		"org.rust.UNION": { fg: s.gold },
		"org.rust.PRIMITIVE_TYPE": { fg: s.gold },
		"org.rust.TYPE_PARAMETER": { fg: s.gold },
		"org.rust.CRATE": { fg: s.gold },
		"org.rust.MODULE": { fg: s.gold },
		"org.rust.ENUM_VARIANT": { fg: s.orange },
		"org.rust.CONSTANT": { fg: s.orange },
		"org.rust.STATIC": { fg: s.orange },
		"org.rust.MUT_STATIC": { fg: s.orange },
		"org.rust.CONST_PARAMETER": { fg: s.orange },
		"org.rust.LIFETIME": { fg: s.orange },
		"org.rust.FIELD": { fg: s.purple },
		"org.rust.PARAMETER": { fg: s.teal },
		"org.rust.MUT_PARAMETER": { fg: s.teal },
		"org.rust.VARIABLE": { fg: s.teal },
		"org.rust.MUT_BINDING": { fg: s.teal },
		"org.rust.SELF_PARAMETER": { fg: s.blue },
		"org.rust.MUT_SELF_PARAMETER": { fg: s.blue },
		"org.rust.SELF_EXPRESSION": { fg: s.blue },
		"org.rust.ATTRIBUTE": { fg: s.teal },
		"org.rust.FORMAT_SPECIFIER": { fg: s.blue },
		"org.rust.FORMAT_PARAMETER": { fg: s.blue },
		"org.rust.KEYWORD_UNSAFE": { fg: s.ember },
		"org.rust.Q_OPERATOR": { fg: s.grey },
		// Kotlin: the keys Darcula styles on its own (enum entries, `it`, mutable variables...).
		KOTLIN_ENUM_ENTRY: { fg: s.orange },
		KOTLIN_MUTABLE_VARIABLE: { fg: s.teal },
		KOTLIN_CLOSURE_DEFAULT_PARAMETER: { fg: s.teal },
		KOTLIN_BACKING_FIELD_VARIABLE: { fg: s.purple },
		KOTLIN_DYNAMIC_PROPERTY_CALL: { fg: s.purple },
		KOTLIN_PACKAGE_FUNCTION_CALL: { fg: s.gold },
		KOTLIN_DYNAMIC_FUNCTION_CALL: { fg: s.gold },
		KOTLIN_VARIABLE_AS_FUNCTION: { fg: s.gold },
		KOTLIN_VARIABLE_AS_FUNCTION_LIKE: { fg: s.gold },
		KOTLIN_FUNCTION_LITERAL_BRACES_AND_ARROW: { fg: s.grey },
		// Java and Scala.
		STATIC_METHOD_ATTRIBUTES: { fg: s.gold },
		"Static method access": { fg: s.gold },
		"Scala Type Alias": { fg: s.gold },
		"Scala Type parameter": { fg: s.gold },
		Class: { fg: s.gold },
		JAVA_KEYWORD: { fg: s.ember },
		// Dart.
		DART_ENUM_CONSTANT: { fg: s.orange },
		DART_LOCAL_FUNCTION_DECLARATION: { fg: s.gold },
		DART_LOCAL_FUNCTION_REFERENCE: { fg: s.gold },
		DART_TYPE_PARAMETER: { fg: s.gold },
		// Go, Python, Swift, C/C++, TypeScript.
		GO_KEYWORD: { fg: s.ember },
		GO_BUILTIN_TYPE: { fg: s.gold },
		"PY.KEYWORD": { fg: s.ember },
		"PY.STRING": { fg: s.sand },
		"PY.DOC_COMMENT": { fg: s.comment, font: "italic" },
		SWIFT_EXTERNAL_PARAMETER: { fg: s.gold },
		SWIFT_ATTRIBUTE_ARGUMENT: { fg: s.teal },
		"OC.CPP_KEYWORD": { fg: s.ember },
		OC_FORMAT_TOKEN: { fg: s.blue },
		"OC.PROTOCOL_REFERENCE": { fg: s.gold },
		"OC.MESSAGE_ARGUMENT": { fg: s.teal },
		"OC.PROPERTY_ATTRIBUTE": { fg: s.ember },
		"OC.CONDITIONALLY_NOT_COMPILED": { fg: s.comment },
		"TS.MODULE_NAME": { fg: s.gold },
		// Sass (indented syntax) and Less.
		SASS_VARIABLE: { fg: s.teal },
		SASS_MIXIN: { fg: s.gold },
		SASS_DIRECTIVE: { fg: s.ember },
		SASS_ATTRIBUTE: { fg: s.purple },
		SASS_CONSTANT: { fg: s.orange },
		SASS_RULE: { fg: s.gold },
		SASS_COMMENT: { fg: s.comment, font: "italic" },
		LESS_VARIABLE: { fg: s.teal },
		// Markup and data.
		XML_NS_PREFIX: { fg: s.green },
		YAML_SCALAR_LIST: { fg: s.sand },
		MARKDOWN_CODE_SPAN_MARKER: { fg: s.sand },
		PHP_HEREDOC_CONTENT: { fg: s.sand },
		PHP_ALIAS_REFERENCE: { fg: s.gold },
		"ReSharper.FORMAT_STRING_ITEM": { fg: s.blue },
		"ReSharper.STRING_ESCAPE_CHARACTER_2": { fg: s.blue },

		// Shell, fish style: commands ember, variables teal.
		"BASH.EXTERNAL_COMMAND": { fg: s.ember },
		"BASH.INTERNAL_COMMAND": { fg: s.ember },
		// Your own functions are commands too (fish style); heredoc markers read as part of the string.
		"BASH.FUNCTION_CALL": { fg: s.ember },
		"BASH.HERE_DOC_START": { fg: s.sand },
		"BASH.HERE_DOC_END": { fg: s.sand },
		"BASH.SHEBANG": { fg: s.comment, font: "italic" },
		"BASH.FUNCTION_DEF_NAME": { fg: s.ember },
		"BASH.VAR_USE": { fg: s.teal },
		"BASH.VAR_DEF": { fg: s.teal },
		"BASH.VAR_USE_BUILTIN": { fg: s.teal },
		"BASH.STRING": { fg: s.sand },

		// Markdown titles by level: ember, ember, gold, sand, green, orange.
		MARKDOWN_HEADER_LEVEL_1: { fg: s.ember, font: "bold" },
		MARKDOWN_HEADER_LEVEL_2: { fg: s.ember, font: "bold" },
		MARKDOWN_HEADER_LEVEL_3: { fg: s.gold, font: "bold" },
		MARKDOWN_HEADER_LEVEL_4: { fg: s.sand, font: "bold" },
		MARKDOWN_HEADER_LEVEL_5: { fg: s.green, font: "bold" },
		MARKDOWN_HEADER_LEVEL_6: { fg: s.orange, font: "bold" },
		MARKDOWN_CODE_SPAN: { fg: s.sand },
		MARKDOWN_CODE_BLOCK: { fg: s.sand },
		MARKDOWN_LINK_TEXT: { fg: s.sand },
		MARKDOWN_LINK_DESTINATION: {
			fg: p.copperText,
			effect: [p.copperText, "underline"],
		},
		MARKDOWN_BOLD: { font: "bold" },
		MARKDOWN_ITALIC: { font: "italic" },
		MARKDOWN_HRULE: { fg: s.grey },

		// Editor features: copper is "you are here".
		IDENTIFIER_UNDER_CARET_ATTRIBUTES: {
			bg: p.solid("editor.wordHighlightBackground"),
		},
		WRITE_IDENTIFIER_UNDER_CARET_ATTRIBUTES: {
			bg: p.solid("editor.wordHighlightBackground"),
		},
		SEARCH_RESULT_ATTRIBUTES: { bg: copperBg("40") },
		WRITE_SEARCH_RESULT_ATTRIBUTES: { bg: copperBg("40") },
		TEXT_SEARCH_RESULT_ATTRIBUTES: {
			bg: p.solid("editor.findMatchBackground"),
		},
		MATCHED_BRACE_ATTRIBUTES: {
			bg: p.solid("editorBracketMatch.background"),
			effect: [p.key("editorBracketMatch.border"), "box"],
		},
		UNMATCHED_BRACE_ATTRIBUTES: {
			fg: p.unexpected,
			effect: [p.unexpected, "wave"],
		},
		ERRORS_ATTRIBUTES: { effect: [p.key("editorError.foreground"), "wave"] },
		// Unresolved names keep their color and get a wavy line (ember text would read as a keyword).
		WRONG_REFERENCES_ATTRIBUTES: {
			effect: [p.key("editorError.foreground"), "wave"],
		},
		WARNING_ATTRIBUTES: { effect: [p.key("editorWarning.foreground"), "wave"] },
		WEAK_WARNING_ATTRIBUTES: { effect: [s.grey, "wave"] },
		INFO_ATTRIBUTES: { effect: [p.key("editorInfo.foreground"), "dotted"] },
		NOT_USED_ELEMENT_ATTRIBUTES: { fg: s.comment },
		DEPRECATED_ATTRIBUTES: { effect: [s.grey, "strike"] },
		MARKED_FOR_REMOVAL_ATTRIBUTES: { effect: [s.ember, "strike"] },
		TODO_DEFAULT_ATTRIBUTES: { fg: s.gold, font: "bold-italic" },
		HYPERLINK_ATTRIBUTES: {
			fg: p.copperText,
			effect: [p.copperText, "underline"],
		},
		FOLLOWED_HYPERLINK_ATTRIBUTES: {
			fg: p.copperText,
			effect: [p.copperText, "underline"],
		},
		CTRL_CLICKABLE: { fg: p.copperText, effect: [p.copperText, "underline"] },
		INLAY_DEFAULT: {
			fg: p.key("editorInlayHint.foreground"),
			bg: p.solid("editorInlayHint.background"),
		},
		INLAY_TEXT_WITHOUT_BACKGROUND: { fg: p.key("editorInlayHint.foreground") },
		INLINE_PARAMETER_HINT: {
			fg: p.key("editorInlayHint.foreground"),
			bg: p.solid("editorInlayHint.background"),
		},
		INLINE_PARAMETER_HINT_HIGHLIGHTED: { fg: p.fg, bg: g2 },
		// Folded code: comment color on the normal background (on g1 it fails AA in light), boxed.
		FOLDED_TEXT_ATTRIBUTES: { fg: s.comment, effect: [g3, "box"] },
		LIVE_TEMPLATE_ATTRIBUTES: { effect: [COPPER, "box"] },
		TEMPLATE_VARIABLE_ATTRIBUTES: { fg: s.teal },
		BREAKPOINT_ATTRIBUTES: { bg: p.over(s.ember, "33") },
		EXECUTIONPOINT_ATTRIBUTES: { bg: copperBg("33") },
		DEBUGGER_INLINED_VALUES: { fg: s.comment, font: "italic" },

		// Diff: low-opacity green / ember, changes teal.
		DIFF_INSERTED: { bg: p.solid("diffEditor.insertedTextBackground") },
		DIFF_DELETED: { bg: p.solid("diffEditor.removedTextBackground") },
		DIFF_MODIFIED: { bg: p.over(s.teal, "1A") },
		DIFF_CONFLICT: { bg: p.over(s.purple, "26") },

		// Run console: the same ANSI colors as the Stag terminals.
		CONSOLE_NORMAL_OUTPUT: { fg: p.key("terminal.foreground") },
		CONSOLE_ERROR_OUTPUT: { fg: p.key("terminal.ansiRed") },
		CONSOLE_SYSTEM_OUTPUT: { fg: s.comment },
		CONSOLE_USER_INPUT: { fg: s.sand },
		LOG_ERROR_OUTPUT: { fg: p.key("terminal.ansiRed") },
		LOG_WARNING_OUTPUT: { fg: s.gold },
		LOG_INFO_OUTPUT: { fg: p.fg },
		LOG_DEBUG_OUTPUT: { fg: s.comment },
		LOG_VERBOSE_OUTPUT: { fg: s.comment },
	};
	// ANSI: JetBrains calls white GRAY, bright black DARKGRAY and bright white WHITE.
	for (const n of ["Red", "Green", "Yellow", "Blue", "Magenta", "Cyan"]) {
		a[`CONSOLE_${n.toUpperCase()}_OUTPUT`] = { fg: p.key(`terminal.ansi${n}`) };
		a[`CONSOLE_${n.toUpperCase()}_BRIGHT_OUTPUT`] = {
			fg: p.key(`terminal.ansiBright${n}`),
		};
	}
	a.CONSOLE_BLACK_OUTPUT = { fg: p.key("terminal.ansiBlack") };
	a.CONSOLE_DARKGRAY_OUTPUT = { fg: p.key("terminal.ansiBrightBlack") };
	a.CONSOLE_GRAY_OUTPUT = { fg: p.key("terminal.ansiWhite") };
	a.CONSOLE_WHITE_OUTPUT = { fg: p.key("terminal.ansiBrightWhite") };
	// The new (block) terminal has its own copies of the ANSI keys; WHITE is white, not bright white.
	for (const n of [
		"Black",
		"Red",
		"Green",
		"Yellow",
		"Blue",
		"Magenta",
		"Cyan",
		"White",
	]) {
		a[`BLOCK_TERMINAL_${n.toUpperCase()}`] = { fg: p.key(`terminal.ansi${n}`) };
		a[`BLOCK_TERMINAL_${n.toUpperCase()}_BRIGHT`] = {
			fg: p.key(`terminal.ansiBright${n}`),
		};
	}
	// Rainbow Brackets plugin: the outermost level is COLOR0. Purple, green, orange, repeated.
	for (const kind of ["ROUND", "SQUARE", "SQUIGGLY", "ANGLE"])
		for (let i = 0; i < 10; i++)
			a[`${kind}_BRACKETS_RAINBOW_COLOR${i}`] = { fg: bracket(i) };

	const colorsXml = Object.entries(colors)
		.map(([k, c]) => `    <option name="${k}" value="${bare(c)}"/>`)
		.join("\n");
	const attrsXml = Object.entries(a)
		.map(([k, x]) => attrXml(k, x))
		.join("\n");
	return `<!-- Generated from the Stag Theme for VS Code (https://github.com/AntlerCode/stag-theme), do not edit. -->
<scheme name="${v.name}" version="142" parent_scheme="${v.light ? "Default" : "Darcula"}">
  <metaInfo>
    <property name="created">2026-12-20T00:00:00</property>
    <property name="ide">idea</property>
    <property name="originalScheme">${v.name}</property>
  </metaInfo>
  <colors>
${colorsXml}
  </colors>
  <attributes>
${attrsXml}
  </attributes>
</scheme>
`;
}

// ---------- UI theme (.theme.json) ----------

function uiTheme(v: V, p: Awaited<ReturnType<typeof load>>) {
	const { s, bg, g1, g2, g3, g4, fg, fgDim } = p;
	const listSel = p.solid("list.activeSelectionBackground");
	const listSelInactive = p.solid("list.inactiveSelectionBackground");
	const hover = p.solid("list.hoverBackground");
	const sel = {
		selectionBackground: listSel,
		selectionForeground: fg,
		selectionInactiveBackground: listSelInactive,
	};
	// Field borders: Stag Light uses VS Code's input.border (dark grey, 3:1 on bone, WCAG AA); Stag Dark
	// keeps g3, a little more visible than VS Code's #242426 in JetBrains' many settings fields.
	const border = v.light ? p.key("input.border") : g3;
	const field = {
		background: bg,
		borderColor: border,
		focusedBorderColor: COPPER,
	};

	return {
		name: v.name,
		dark: !v.light,
		author: "AntlerCode",
		editorScheme: `/themes/${v.id}.xml`,
		colors: { copper: COPPER, bg, g1, g2, g3, g4, fg, fgDim },
		ui: {
			"*": {
				background: bg,
				foreground: fg,
				infoForeground: fgDim,
				disabledForeground: g4,
				inactiveBackground: bg,
				borderColor: g2,
				separatorColor: g2,
				focusColor: COPPER,
				focusedBorderColor: COPPER,
				hoverBackground: hover,
				...sel,
			},
			ActionButton: {
				hoverBackground: g2,
				hoverBorderColor: g2,
				pressedBackground: g3,
				pressedBorderColor: g3,
			},
			Button: {
				foreground: fg,
				startBackground: g1,
				endBackground: g1,
				startBorderColor: g3,
				endBorderColor: g3,
				focusedBorderColor: COPPER,
				default: {
					foreground: p.onCopper,
					startBackground: COPPER,
					endBackground: COPPER,
					startBorderColor: COPPER,
					endBorderColor: COPPER,
					focusedBorderColor: COPPER,
					focusColor: COPPER,
				},
			},
			ComboBox: {
				...field,
				nonEditableBackground: bg,
				ArrowButton: { background: bg, nonEditableBackground: bg },
			},
			CompletionPopup: {
				selectionBackground: listSel,
				selectionInactiveBackground: listSelInactive,
				matchForeground: p.copperText,
			},
			Component: {
				borderColor: border,
				focusColor: COPPER,
				focusedBorderColor: COPPER,
			},
			Counter: { background: COPPER, foreground: p.onCopper },
			DefaultTabs: {
				underlineColor: COPPER,
				inactiveUnderlineColor: g4,
				hoverBackground: g1,
				background: bg,
			},
			EditorTabs: {
				background: bg,
				underlineColor: COPPER,
				inactiveUnderlineColor: g4,
				underlinedTabBackground: g1,
				underlinedTabForeground: fg,
				hoverBackground: g1,
				inactiveColoredFileBackground: bg,
			},
			Editor: {
				background: bg,
				foreground: fg,
				SearchField: { background: bg },
			},
			FileColor: {
				Yellow: p.over(s.gold, "1A"),
				Green: p.over(s.green, "1A"),
				Blue: g1,
				Rose: p.over(s.ember, "1A"),
				Orange: p.over(s.orange, "1A"),
				Violet: p.over(s.purple, "1A"),
			},
			Link: {
				activeForeground: p.copperText,
				hoverForeground: p.copperText,
				pressedForeground: p.copperText,
				visitedForeground: p.copperText,
			},
			List: { background: bg, hoverBackground: hover, ...sel },
			MainToolbar: {
				background: bg,
				inactiveBackground: bg,
				Dropdown: { hoverBackground: g2, pressedBackground: g3 },
				Icon: { hoverBackground: g2, pressedBackground: g3 },
			},
			MainWindow: { background: bg },
			Menu: {
				background: g1,
				borderColor: g2,
				separatorColor: g2,
				selectionBackground: listSel,
			},
			MenuItem: { background: g1, selectionBackground: listSel },
			NavBar: { borderColor: g2 },
			Notification: {
				background: g1,
				borderColor: g3,
				errorBackground: g1,
				errorBorderColor: s.ember,
			},
			Panel: { background: bg },
			Popup: {
				background: g1,
				borderColor: g3,
				Header: { activeBackground: g1, inactiveBackground: g1 },
				separatorColor: g2,
			},
			PopupMenu: { background: g1, selectionBackground: listSel },
			ProgressBar: {
				progressColor: COPPER,
				indeterminateStartColor: COPPER,
				indeterminateEndColor: g4,
				trackColor: g2,
				passedColor: s.green,
				failedColor: s.ember,
			},
			ScrollBar: {
				thumbColor: `#${bare(g2)}99`,
				hoverThumbColor: g3,
				Mac: { thumbColor: `#${bare(g2)}99`, hoverThumbColor: g3 },
				Transparent: { thumbColor: `#${bare(g2)}99`, hoverThumbColor: g3 },
			},
			SearchEverywhere: {
				Header: { background: g1 },
				SearchField: { background: g1 },
				Tab: { selectedBackground: g2 },
			},
			SearchMatch: { startBackground: COPPER, endBackground: COPPER },
			SidePanel: { background: bg },
			StatusBar: {
				background: bg,
				borderColor: g2,
				Widget: { hoverBackground: g2 },
			},
			TabbedPane: {
				underlineColor: COPPER,
				focusColor: g1,
				hoverColor: g1,
				contentAreaColor: g2,
			},
			Table: { background: bg, gridColor: g2, ...sel },
			TextArea: { background: bg },
			TextField: field,
			PasswordField: field,
			FormattedTextField: field,
			TitlePane: { background: bg, inactiveBackground: bg },
			ToggleButton: {
				onBackground: COPPER,
				onForeground: p.onCopper,
				offBackground: g2,
			},
			ToolTip: { background: g1, borderColor: g3 },
			ToolWindow: {
				background: bg,
				Header: { background: bg, inactiveBackground: bg },
				HeaderTab: {
					selectedInactiveBackground: g1,
					hoverBackground: g1,
					underlineColor: COPPER,
				},
				// Active tool window: a copper icon, and only the quietest box behind it.
				Button: {
					selectedForeground: COPPER,
					selectedBackground: g1,
					hoverBackground: g1,
				},
				Stripe: { background: bg },
			},
			Tree: {
				background: bg,
				hoverBackground: hover,
				...sel,
				modifiedItemForeground: p.key(
					"gitDecoration.modifiedResourceForeground",
				),
			},
			ValidationTooltip: {
				errorBackground: g1,
				errorBorderColor: s.ember,
				warningBackground: g1,
				warningBorderColor: s.gold,
			},
			Island: { borderColor: g2 },
		},
		icons: {
			ColorPalette: {
				"Actions.Grey": s.grey,
				"Actions.GreyInline": s.grey,
				"Actions.Red": s.ember,
				"Actions.Yellow": s.gold,
				"Actions.Green": s.green,
				"Actions.Blue": s.teal,
				"Objects.Grey": s.grey,
				"Objects.RedStatus": s.ember,
				"Objects.Red": s.ember,
				"Objects.Pink": s.purple,
				"Objects.Yellow": s.gold,
				"Objects.Green": s.green,
				"Objects.Blue": s.teal,
				"Objects.Purple": s.purple,
				"Objects.BlackText": SHADOW,
				"Objects.YellowDark": s.orange,
				"Objects.GreenAndroid": s.green,
				"Checkbox.Background.Default": bg,
				"Checkbox.Border.Default": p.key("checkbox.border"),
				"Checkbox.Background.Selected": COPPER,
				"Checkbox.Border.Selected": COPPER,
				"Checkbox.Foreground.Selected": p.onCopper,
				"Checkbox.Focus.Wide": COPPER,
				"Checkbox.Focus.Thin.Default": COPPER,
				"Checkbox.Focus.Thin.Selected": COPPER,
				"Checkbox.Background.Disabled": g1,
				"Checkbox.Border.Disabled": g3,
				"Checkbox.Foreground.Disabled": g4,
			},
		},
	};
}

// ---------- plugin.xml ----------

async function pluginXml() {
	const pkg = await Bun.file("package.json").json();
	const providers = variants
		.map(
			(v) =>
				`    <themeProvider id="dev.antlercode.stag.${v.id}" path="/themes/${v.id}.theme.json"/>`,
		)
		.join("\n");
	return `<!-- Generated by scripts/build-jetbrains.ts, do not edit. -->
<idea-plugin>
  <id>dev.antlercode.stag</id>
  <name>Stag Theme</name>
  <version>${pkg.version}</version>
  <vendor url="https://antlercode.dev">AntlerCode</vendor>
  <description><![CDATA[
<p>A calm, earthy theme that feels like a walk through a forested mountain range: warm golds,
soft purples, deep pine and sandstone, with quiet keywords so what your code <i>does</i> stands out.</p>
<p>Four versions: <b>Stag Dark</b>, <b>Stag Dark High Vis Brackets</b>, <b>Stag Light</b> and
<b>Stag Light High Vis Brackets</b>. The light versions meet WCAG AA.</p>
<p>Brackets go purple, green, orange by nesting level. Install the <i>Rainbow Brackets</i> plugin to
see them; Stag sets its colors.</p>
<p>Also available for VS Code, Neovim and terminals:
<a href="https://github.com/AntlerCode/stag-theme">github.com/AntlerCode/stag-theme</a>.</p>
]]></description>
  <idea-version since-build="242"/>
  <depends>com.intellij.modules.platform</depends>
  <extensions defaultExtensionNs="com.intellij">
${providers}
  </extensions>
</idea-plugin>
`;
}

// ---------- Write ----------

rmSync(RES, { recursive: true, force: true });
mkdirSync(`${RES}/META-INF`, { recursive: true });
mkdirSync(`${RES}/themes`, { recursive: true });
for (const v of variants) {
	const p = await load(v);
	await Bun.write(
		`${RES}/themes/${v.id}.theme.json`,
		`${JSON.stringify(uiTheme(v, p), null, 2)}\n`,
	);
	await Bun.write(`${RES}/themes/${v.id}.xml`, scheme(v, p));
}
await Bun.write(`${RES}/META-INF/plugin.xml`, await pluginXml());
// Plugin icon (40x40): the Stag logo, hand-made in scripts/jetbrains/.
await Bun.write(
	`${RES}/META-INF/pluginIcon.svg`,
	Bun.file("scripts/jetbrains/pluginIcon.svg"),
);

const { version } = await Bun.file("package.json").json();
const jar = `build/stag-theme-jetbrains-${version}.jar`;
rmSync(`${OUT}/build`, { recursive: true, force: true });
mkdirSync(`${OUT}/build`, { recursive: true });
// A JetBrains theme plugin is a plain jar: plugin.xml plus the theme files.
const zip = Bun.spawnSync(["zip", "-qrX", `../${jar}`, "META-INF", "themes"], {
	cwd: RES,
});
if (zip.exitCode !== 0) throw new Error(`zip failed: ${zip.stderr}`);
// A copy without the version, so a local IDE can link to it and keep working after a version bump.
await Bun.write(
	`${OUT}/build/stag-theme-jetbrains.jar`,
	Bun.file(`${OUT}/${jar}`),
);
console.log(`JetBrains: ${OUT}/${jar}`);
