-- Stag for Neovim, by AntlerCode. https://github.com/AntlerCode/stag.nvim
-- The colors come from the Stag Theme for VS Code (lua/stag/palettes.lua is generated from it).

local M = {}

M.config = {
	-- Comments in italic, like in VS Code.
	italic_comments = true,
	-- Leave the editor background empty so the terminal background shows through.
	transparent = false,
	-- function(colors) returning { GroupName = { fg = ..., bg = ... } } to change or add groups.
	overrides = nil,
}

local names = {
	dark = "stag",
	["dark-high-vis"] = "stag-high-vis",
	light = "stag-light",
	["light-high-vis"] = "stag-light-high-vis",
}

function M.setup(opts)
	M.config = vim.tbl_deep_extend("force", M.config, opts or {})
end

-- The colors of one version, for statuslines or your own highlights.
-- variant: "dark", "dark-high-vis", "light" or "light-high-vis".
function M.colors(variant)
	return require("stag.palettes")[variant or "dark"]
end

function M.load(variant)
	local c = require("stag.palettes")[variant]
	if not c then
		error("stag.nvim: unknown version " .. tostring(variant))
	end

	vim.cmd("highlight clear")
	if vim.fn.exists("syntax_on") == 1 then
		vim.cmd("syntax reset")
	end
	-- Unset the name before changing 'background', so Neovim doesn't reload the previous scheme.
	vim.g.colors_name = nil
	vim.o.termguicolors = true
	if vim.o.background ~= c.mode then
		vim.o.background = c.mode
	end

	local groups = require("stag.groups").get(c, M.config)
	if type(M.config.overrides) == "function" then
		groups = vim.tbl_extend("force", groups, M.config.overrides(c) or {})
	end
	for name, spec in pairs(groups) do
		vim.api.nvim_set_hl(0, name, spec)
	end

	for i, color in ipairs(c.terminal) do
		vim.g["terminal_color_" .. (i - 1)] = color
	end

	vim.g.colors_name = names[variant]
end

return M
