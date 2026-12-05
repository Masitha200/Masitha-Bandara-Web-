# Git Command Cheat Sheet

Grouped by what you are trying to do, not alphabetically.

---

## See what is going on

```bash
git status                 # working tree + staging area
git log --oneline --graph  # compact history
git diff                   # unstaged changes
git diff --staged          # staged changes
git show <commit>          # one commit in detail
```

## Start work

```bash
git switch -c feature/login       # new branch from current HEAD
git switch main                   # move to an existing branch
git fetch origin                  # update remote refs, do not merge
git pull --rebase origin main     # replay your commits on top
```

## Stage and commit

```bash
git add path/to/file        # stage one file
git add -p                  # stage hunks interactively
git commit -m "message"     # commit staged changes
git commit --amend          # edit the last commit (before pushing)
```

Write messages in the imperative: **Add**, **Fix**, **Remove**, **Refactor**.
Explain *why* in the body when it is not obvious.

## Undo safely

```bash
git restore path/to/file            # discard unstaged changes to a file
git restore --staged path/to/file   # unstage, keep the changes
git revert <commit>                 # new commit that undoes a pushed commit
git reset --soft HEAD~1             # undo last commit, keep changes staged
git reset --hard HEAD~1             # DESTROY last commit and changes
git reflog                          # find commits you thought were lost
```

Rule: on a shared branch, use `revert`. On your own unpushed branch, `reset` is
fine.

## Branches and merges

```bash
git branch -vv                 # local branches and their upstreams
git merge feature/login        # merge into current branch
git rebase main                # replay current branch on main
git branch -d feature/login    # delete merged branch
git push -u origin HEAD        # publish branch and set upstream
```

## Conflicts

```bash
git status                 # lists conflicted files
# edit the file, keep the correct lines, delete <<<<<<< markers
git add resolved-file
git rebase --continue      # or: git merge --continue
git rebase --abort         # bail out and return to the previous state
```

## Fix a mistake

```bash
git commit --amend --no-edit          # add staged file to last commit
git push --force-with-lease           # safer force push (own branch only)
git cherry-pick <commit>              # copy a commit onto current branch
git stash push -m "wip"               # park changes
git stash pop                         # bring them back
```

Never `git push --force` to a shared branch. `--force-with-lease` refuses if
someone else pushed in the meantime.

## Quick recovery table

| Problem | Command |
| --- | --- |
| Committed to the wrong branch | `git cherry-pick` to the right branch, then reset the wrong one |
| Need the old version of a file | `git restore --source=<commit> -- path` |
| Lost a commit after reset | `git reflog`, then `git reset --hard <sha>` |
| Accidentally staged secrets | unstage, rotate the secret, then clean history |
| Merge gone wrong | `git merge --abort` or `git reset --hard ORIG_HEAD` |
