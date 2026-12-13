# The Claude launchers start the Claude app with Claude's own git/ssh identity
# (see ~/.config/claude/hooks/claude-identity), and shells in the app's Terminal
# panel inherit it. Undo it there, so commands typed by hand use your own
# identity. Claude's Bash tool sets CLAUDECODE, and keeps it.
if status is-interactive; and set -q CLAUDE_IDENTITY; and not set -q CLAUDECODE
    if test -n "$CLAUDE_IDENTITY_SSH_AUTH_SOCK"
        set -gx SSH_AUTH_SOCK $CLAUDE_IDENTITY_SSH_AUTH_SOCK
    else
        set -e SSH_AUTH_SOCK
    end
    for v in (set -n | string match -r '^GIT_CONFIG_(?:KEY|VALUE)_\d+$')
        set -e $v
    end
    set -e GIT_CONFIG_COUNT CLAUDE_SSH_KEY CLAUDE_IDENTITY CLAUDE_IDENTITY_SSH_AUTH_SOCK
end
