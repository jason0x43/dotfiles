# Dotfiles

Dotfiles! Err...yay!

## Environment

I spend most of my time in the terminal.

- Terminal: [Rex](https://www.superlogical.com/rex)
- Shell: [zsh](https://www.zsh.org) with a [starship](https://starship.rs)
  prompt. The [fish](https://fishshell.com) config is still maintained.
- Editor: [neovim](https://neovim.io)
- macOS automation: [Hammerspoon 2](https://www.hammerspoon.org)

Configs for other tools I've used or still use occasionally (ghostty, kitty,
wezterm, tmux, zellij, nushell) are kept too.

### Zsh

`~/.zshenv` sets `ZDOTDIR=~/.config/zsh`. `.zshrc` sources `conf.d/*.zsh` in
name order, and `60-plugins.zsh` (line editor plugins) has to stay last.
Plugins are plain git clones fetched with `zfetch` into
`$XDG_DATA_HOME/zsh/plugins`; there's no plugin manager.

## Paths

The location of my dotfiles is specified by the `DOTFILES` environment variable,
set to `~/.dotfiles` by default. Things that shouldn’t be in the repo, like
sensitive or host-specific information, live alongside the managed files in
`~/.config` (for example `~/.config/git/local`,
`~/.config/zsh/local/zshrc`, or `~/.config/fish/conf.d/99_local_*.fish`). Add them to `dotfiles ignore` so
`dotfiles status` hides them and `dotfiles import` and git skip them.

Git doesn't support environment variable expansion in `include` statements in
`.gitconfig`, but it will automatically look in `~/.config/git/config`, and the
other tools I use can be pointed at `~/.config` as necessary.

Transient files, like vim sessions or zsh completions, are stored under
`XDG_CACHE_HOME`, set to `~/.cache` by default.

## Managing dotfiles

Files managed by the repo live in `home/`, named and arranged exactly as they
are in `~` (so `~/.config/fish/config.fish` lives at
`home/.config/fish/config.fish`). Each file is symlinked individually, and
directories in `~` are always real directories, so files that are specific to
one machine can live right next to linked ones. Anything that isn't in the
repo is local.

The `bin/dotfiles` script manages the links:

- `dotfiles sync` — link every file in `home/` (except files git ignores) into
  `~`, replace stale links, and remove links to files that were removed from
  the repo. Local files that are in the way are left alone unless `--force` is
  given, in which case they're backed up to `~/.local/state/dotfiles/backups`
  first.
- `dotfiles import <path>...` — move files from `~` into `home/` and replace
  them with links. Importing a directory imports every file in it.
- `dotfiles forget <path>...` — the reverse of `import`
- `dotfiles status [dir...]` — show links that need attention, and untracked
  files in `~` that aren't in the repo. By default it checks everything under
  the top-level directories in `home/` (e.g. `~/.config`), only descending into
  directories that also exist in the repo.

- `dotfiles ignore <path>...` — hide local files from `status`

`sync`, `import`, and `forget` take `-n`/`--dry-run`.

A `pre-push` hook in `.githooks/` fails the push if `dotfiles status` isn't
clean. Enable it in a clone with `git config core.hooksPath .githooks`.

Files that git ignores are never linked or listed as untracked. There are two
places for ignore rules:

- `.gitignore` files in the repo, for generic patterns that describe the repo's
  own contents (e.g. `fish_variables` in `home/.config/fish/.gitignore`)
- `~/.config/dotfiles/ignore`, for the local files on a particular machine
  (e.g. apps you don't manage). It uses gitignore syntax with paths relative to
  `~`, and isn't part of the repo, so the list stays private. `dotfiles ignore`
  adds rules to it, or it can be edited directly. Its rules are copied into the
  repo's `.git/info/exclude`, so git won't add those files either.

Some apps save files by replacing them, which turns a link back into a regular
file. `status` reports these as conflicts; `dotfiles import -f <path>` keeps the
local version, and `dotfiles sync -f` keeps the repo's.

`dotfiles update [module...]` installs core homebrew packages and updates
tools and plugins (`dotfiles update --list` shows the modules). Its `launchd`
module installs the macOS LaunchAgents in `launchd/`. On a new machine, run
`dotfiles sync && dotfiles update`.

To turn a LaunchAgent off on one machine, ignore it there and update:

    dotfiles ignore ~/Library/LaunchAgents/local.colima.plist
    dotfiles update launchd

The update also unloads the job if it's already running. To turn it back on,
remove its line from `~/.config/dotfiles/ignore` and update again.
