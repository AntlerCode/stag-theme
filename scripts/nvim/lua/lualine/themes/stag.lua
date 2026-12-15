-- lualine theme for Stag: `theme = "stag"` follows whichever Stag version is active.

local variants = {
	stag = "dark",
	["stag-high-vis"] = "dark-high-vis",
	["stag-light"] = "light",
	["stag-light-high-vis"] = "light-high-vis",
}
local c = require("stag").colors(variants[vim.g.colors_name] or "dark")

-- c.on[name] is shadow or bone, whichever reads better on that color.
local function mode(name)
	return {
		a = { fg = c.on[name], bg = c[name], gui = "bold" },
		b = { fg = c.fg, bg = c.g2 },
		c = { fg = c.fg_dim, bg = c.g1 },
	}
end

return {
	normal = mode("copper"),
	insert = mode("green"),
	visual = mode("purple"),
	replace = mode("ember"),
	command = mode("gold"),
	terminal = mode("teal"),
	inactive = {
		a = { fg = c.fg_dim, bg = c.g1 },
		b = { fg = c.fg_dim, bg = c.g1 },
		c = { fg = c.fg_dim, bg = c.g1 },
	},
}
