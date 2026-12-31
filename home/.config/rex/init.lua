-- Rex config, migrated from kitty (~/.config/kitty/kitty.d/mappings.conf).

-- ctrl+a is a prefix; ctrl+a twice still sends ctrl+a to the program.
rex.bind("ctrl+a>ctrl+a", "pane.send_key", { key = "ctrl+a" })

-- Tabs
rex.bind("shift+left", "client.tab.previous")                          -- mappings.conf:9
rex.bind("shift+right", "client.tab.next")                             -- mappings.conf:10
rex.bind("shift+cmd+left", "client.tab.move", { direction = "backward" }) -- mappings.conf:12
rex.bind("shift+cmd+right", "client.tab.move", { direction = "forward" }) -- mappings.conf:13

-- Pane resizing
rex.bind("alt+w", "pane.resize", { direction = "right" })              -- mappings.conf:15 wider
rex.bind("alt+t", "pane.resize", { direction = "down" })               -- mappings.conf:16 taller
rex.bind("alt+s", "pane.resize", { direction = "up" })                 -- mappings.conf:17 shorter
rex.bind("alt+n", "pane.resize", { direction = "left" })               -- mappings.conf:18 narrower

-- Splits
rex.bind("ctrl+a>shift+\\", "pane.split", { direction = "right" })     -- mappings.conf:20
rex.bind("ctrl+a>-", "pane.split", { direction = "down" })             -- mappings.conf:21

-- Copy mode (vim-style scrollback selection)
rex.bind("ctrl+a>c", "pane.copy_mode.enter")

-- Config
rex.bind("ctrl+a>r", "client.config.reload")                           -- mappings.conf:41

-- shift+enter sends a newline (\n is ctrl+j)
-- rex.bind("shift+enter", "pane.send_key", { key = "ctrl+j" })           -- mappings.conf:50

-- Border resize mode (mappings.conf:30-39). kitty's border_resize.py kitten moves
-- the active split's border in a direction, which is what pane.resize does.
-- ctrl+a then h/j/k/l resizes once and enters the mode; h/j/k/l keep resizing;
-- escape leaves. Exclusive, so stray keys can't be typed into the shell by accident.
rex.action{
  name  = "resize_then_border_mode",
  title = "Resize Pane and Enter Border Resize Mode",
  args  = { direction = "string" },
  run   = function(ctx, args)
    rex.client.queue("pane.resize", { direction = args.direction })
    rex.client.queue("client.mode.enter", { name = "border_resize" })
  end,
}
rex.mode("border_resize", { exclusive = true })
rex.bind("border_resize/h", "pane.resize", { direction = "left" })     -- mappings.conf:31
rex.bind("border_resize/j", "pane.resize", { direction = "down" })     -- mappings.conf:32
rex.bind("border_resize/k", "pane.resize", { direction = "up" })       -- mappings.conf:33
rex.bind("border_resize/l", "pane.resize", { direction = "right" })    -- mappings.conf:34
rex.bind("border_resize/escape", "client.mode.exit")                   -- mappings.conf:35
rex.bind("border_resize/enter", "client.mode.exit")
rex.bind("ctrl+a>h", "resize_then_border_mode", { direction = "left" })  -- mappings.conf:36
rex.bind("ctrl+a>j", "resize_then_border_mode", { direction = "down" })  -- mappings.conf:37
rex.bind("ctrl+a>k", "resize_then_border_mode", { direction = "up" })    -- mappings.conf:38
rex.bind("ctrl+a>l", "resize_then_border_mode", { direction = "right" }) -- mappings.conf:39

-- Pane switching. When nvim is in the foreground the key goes to nvim, whose
-- ctrl+hjkl maps move between its own windows and call `rex focus` at the edge
-- (home/.config/nvim/lua/user/terminal.lua).
local function is_nvim(ctx)
  local ok, info = pcall(rex.block.call, "com.superlogical.terminal", "process", {})
  local fg = ok and info and info.foreground
  return fg ~= nil and (fg.name == "nvim" or fg.name == "vim")
end

local function nav(key, direction)
  rex.bind(key, function(ctx, ev)
    if is_nvim(ctx) then
      return false -- falls through to the terminal
    end
    -- rex.client.queue only works inside actions, so call the server directly.
    local _, err = rex.session.focus_direction{ direction = direction }
    if err ~= nil then
      rex.log("focus_direction failed: " .. tostring(err))
    end
    return true
  end)
end

nav("ctrl+h", "left")
nav("ctrl+j", "down")
nav("ctrl+k", "up")
nav("ctrl+l", "right")

--------------------------------------------
-- Enable ssh agent forwarding for a session
--------------------------------------------

local HOME = os.getenv("HOME")

-- Rex Server's PATH may not include its own CLI.
local REX = HOME .. "/Library/Application Support/com.superlogical.rex/RexServer"
  .. "/Versions/Current/Rex Server.app/Contents/MacOS/rex"

-- The agent Rex Server inherited. For 1Password, Secretive, etc., use that
-- socket's full path.
local AGENT = HOME .. '/Library/Group Containers/2BUA8C4S2C.com.1password/t/agent.sock'

-- Build `rex [-S server] forward <subcommand> -s <session> ...`
local function forward_cmd(ctx, subcommand, ...)
  local argv = { REX }
  if ctx.server then
    table.insert(argv, "-S")
    table.insert(argv, ctx.server)
  end
  for _, arg in ipairs({ "forward", subcommand, "-s", ctx.session_id, ... }) do
    table.insert(argv, arg)
  end
  return argv
end

local function run(argv)
  local r, err = rex.exec(argv, { timeout = 10 })
  if not r then error(err, 0) end
  if not r.ok then error(r.stderr, 0) end
  return r.stdout
end

local function notify(message)
  rex.exec({
    "/usr/bin/osascript",
    "-e", "on run argv",
    "-e", 'display notification (item 1 of argv) with title "Rex SSH Agent"',
    "-e", "end run",
    "--", message,
  }, { timeout = 5 })
end

-- Show an action's result or error, since Rex actions are otherwise silent.
local function notifying(fn)
  return function(ctx)
    local ok, message = pcall(fn, ctx)
    notify(tostring(message))
    if not ok then error(message, 0) end
  end
end

rex.action{
  name  = "forward_ssh_agent",
  title = "Forward SSH Agent to This Session",
  run   = notifying(function(ctx)
    if not ctx.server then error("Not a remote session", 0) end
    if not AGENT then error("No SSH agent socket configured", 0) end

    -- Detached, because Rex kills an action's commands when it returns.
    local h, err = rex.exec.start(
      forward_cmd(ctx, "ssh-agent", "--agent", AGENT), { detach = true })
    if not h then error(err, 0) end

    -- An exit this early means the forward failed.
    local exited = h:wait(2)
    if exited then error("Forward failed: " .. exited.stderr, 0) end
    return "Forwarding to " .. ctx.server
  end),
}

rex.action{
  name  = "stop_ssh_agent",
  title = "Stop SSH Agent Forward",
  run   = notifying(function(ctx)
    local listing = rex.json.decode(run(forward_cmd(ctx, "ls", "--json")))
    local ids = {}
    for _, f in ipairs(listing.forwards or {}) do
      if f.connect == AGENT then table.insert(ids, f.block_id) end
    end
    if #ids == 0 then return "Nothing to stop" end
    run(forward_cmd(ctx, "close", unpack(ids)))
    return "Stopped forwarding"
  end),
}

rex.bind("shift+cmd+a", "forward_ssh_agent")
