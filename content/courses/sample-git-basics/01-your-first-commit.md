---
title: Your first commit
summary: Create a repository and save your first snapshot.
minutes: 10
objectives:
  - Initialize a repository
  - Stage and commit a file
---

## Why commits matter

A commit is a saved snapshot you can return to at any time.

```bash title="terminal"
mkdir notes && cd notes
git init
echo "# My notes" > README.md
git add README.md
git commit -m "docs: add readme"
```

> [!TIP]
> Write commit messages in the imperative: "add readme", not "added readme".

> [!EXERCISE]
> Create a second file, stage it, and commit it with a clear message.

> [!SOLUTION]
> `echo "todo" > todo.md && git add todo.md && git commit -m "docs: add todo"`

```quiz
{
  "question": "Which command saves a snapshot of staged changes?",
  "options": ["git add", "git commit", "git push"],
  "answer": 1,
  "explanation": "git add stages changes; git commit records them as a snapshot."
}
```
