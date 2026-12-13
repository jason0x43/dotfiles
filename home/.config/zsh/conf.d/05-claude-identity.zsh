# The Claude launchers start the Claude app with Claude's own git/ssh identity
# (see ~/.config/claude/hooks/claude-identity), and shells in the app's Terminal
# panel inherit it. Undo it there, so commands typed by hand use your own
# identity. Claude's Bash tool sets CLAUDECODE, and keeps it.
if [[ -n $CLAUDE_IDENTITY && -z $CLAUDECODE ]]; then
	if [[ -n $CLAUDE_IDENTITY_SSH_AUTH_SOCK ]]; then
		export SSH_AUTH_SOCK=$CLAUDE_IDENTITY_SSH_AUTH_SOCK
	else
		unset SSH_AUTH_SOCK
	fi
	unset -m 'GIT_CONFIG_KEY_<->' 'GIT_CONFIG_VALUE_<->'
	unset GIT_CONFIG_COUNT CLAUDE_SSH_KEY CLAUDE_IDENTITY CLAUDE_IDENTITY_SSH_AUTH_SOCK
fi
