# _unused

These files are **not part of the running app** — nothing imports or renders them.
They were left over after the Dashboard was rebuilt as a single page that inlines
its own sidebar, calendar, search, add-task form, and progress bar.

Kept here (instead of deleted) so they're recoverable if you want to reference or
revive any of them.

| File | What it was |
|------|-------------|
| `addTask.jsx` | Old standalone add-task form (now inlined in `pages/Dashboard.jsx`) |
| `taskList.jsx` | Old task list wrapper |
| `SearchBar.jsx` | Old search bar (search now lives in the Dashboard header) |
| `FilterButton.jsx` | Old filter pill (filters now inlined in Dashboard) |
| `ProgressSection.jsx` | Old progress bar (now inlined in Dashboard) |
| `WelcomeSection.jsx` | Old greeting block (now inlined in Dashboard) |
| `sidebar.jsx` | Old sidebar (replaced by `components/Sidebar.jsx`) |
| `Footer.jsx` | Old footer, never wired up |
| `Navbar.jsx` | Old navbar — was imported in `App.jsx` but never rendered |
| `DELETE.JS` | Empty leftover file |
| `lyst.code-workspace` | VS Code workspace file that was misplaced inside `src/` |

**Note:** relative imports inside these files still resolve because `_unused/` sits at
the same depth as `components/` under `src/`. If you move a file back out, double-check
its import paths.
