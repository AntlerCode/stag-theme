#!/bin/sh
# Stag Dark, part of Stag Theme by AntlerCode (https://github.com/AntlerCode/stag-theme)
# Generated from themes/stag-dark.json, do not edit by hand.
# Adds a "Stag Dark" profile to GNOME Terminal, or updates it if it's already there.
# Run it with:  sh stag-dark.sh
set -e
command -v dconf >/dev/null 2>&1 || { echo "dconf not found: this script is for GNOME Terminal on Linux." >&2; exit 1; }

ID=5b0f6c2e-7a1d-4c3b-9e8f-5374616744ab
P=/org/gnome/terminal/legacy/profiles:

list=$(dconf read "$P/list")
case "$list" in
	"") list="['b1dcc9dd-5262-4d8d-a863-c897e6d979b9', '$ID']" ;;
	"@as []" | "[]") list="['$ID']" ;;
	*"$ID"*) ;;
	*) list=$(printf '%s' "$list" | sed "s/]$/, '$ID']/") ;;
esac
dconf write "$P/list" "$list"

dconf write "$P/:$ID/visible-name" "'Stag Dark'"
dconf write "$P/:$ID/use-theme-colors" "false"
dconf write "$P/:$ID/background-color" "'#1A1A1B'"
dconf write "$P/:$ID/foreground-color" "'#D0D3CF'"
dconf write "$P/:$ID/palette" "['#242426', '#9E3A3E', '#4A9E5C', '#D9BE8E', '#7F9CF5', '#C9A0DC', '#F2B43C', '#9A9C98', '#7D8A8C', '#FFA24A', '#4A9E5C', '#F2B43C', '#6FC3C7', '#9E3A3E', '#F2B43C', '#D0D3CF']"
dconf write "$P/:$ID/cursor-colors-set" "true"
dconf write "$P/:$ID/cursor-background-color" "'#B87333'"
dconf write "$P/:$ID/cursor-foreground-color" "'#1A1A1B'"
dconf write "$P/:$ID/highlight-colors-set" "true"
dconf write "$P/:$ID/highlight-background-color" "'#513923'"
dconf write "$P/:$ID/highlight-foreground-color" "'#D0D3CF'"

echo "Stag Dark is now a GNOME Terminal profile."
echo "To use it everywhere: Preferences, click Stag Dark, then its menu (the arrow) and Set as Default."
