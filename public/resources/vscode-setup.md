# VS Code Setup Guide

A small, fast setup for Python and web development. Install less, configure
less, understand more.

---

## 1. Extensions worth installing

| Extension | Why |
| --- | --- |
| Python (Microsoft) | Interpreter selection, debugging, environments |
| Pylance | Type checking and autocomplete for Python |
| Ruff | Fast linting and formatting |
| ESLint | JavaScript / TypeScript correctness |
| Prettier | Consistent formatting for web files |
| Tailwind CSS IntelliSense | Class completion and previews |
| GitLens | Blame, history and commit context |
| Error Lens | Show errors inline instead of on hover |

Skip theme and icon packs until the basics work. They do not make you faster.

## 2. Settings that age well

Open **Settings (JSON)** and merge these in:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.rulers": [88],
  "editor.bracketPairColorization.enabled": true,
  "editor.guides.bracketPairs": "active",
  "files.trimTrailingWhitespace": true,
  "files.insertFinalNewline": true,
  "python.analysis.typeCheckingMode": "basic",
  "[python]": {
    "editor.defaultFormatter": "charliermarsh.ruff",
    "editor.codeActionsOnSave": {
      "source.organizeImports": "explicit"
    }
  }
}
```

## 3. Python environments

```bash
python -m venv .venv
.venv\Scripts\activate        # Windows
source .venv/bin/activate     # macOS / Linux
```

Then in VS Code: **Ctrl/Cmd + Shift + P → Python: Select Interpreter** and pick
the one inside `.venv`. If the wrong interpreter is selected, imports will look
broken for no reason.

Add a `.vscode/settings.json` to the project if a team needs the same setup:

```json
{
  "python.defaultInterpreterPath": "${workspaceFolder}/.venv/Scripts/python.exe"
}
```

## 4. Useful keybindings

| Action | Shortcut |
| --- | --- |
| Command palette | `Ctrl/Cmd + Shift + P` |
| Quick file open | `Ctrl/Cmd + P` |
| Go to definition | `F12` |
| Rename symbol | `F2` |
| Multi-cursor | `Alt + Click` |
| Toggle terminal | ``Ctrl + ` `` |
| Format document | `Shift + Alt + F` |
| Search across files | `Ctrl/Cmd + Shift + F` |

## 5. Debugging instead of printing

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Python: current file",
      "type": "debugpy",
      "request": "launch",
      "program": "${file}",
      "console": "integratedTerminal",
      "justMyCode": true
    }
  ]
}
```

Set a breakpoint with `F9`, start with `F5`, and inspect real values instead of
adding `print()` calls and guessing.

## 6. Workspace hygiene

- One folder per project; do not open your entire home directory.
- Commit `.vscode/settings.json` only when it helps the whole team.
- Add `.venv/`, `node_modules/`, `.next/` and `__pycache__/` to `.gitignore`.
- Use the integrated terminal; it inherits the workspace folder.
