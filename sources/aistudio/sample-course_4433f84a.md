နမူနာ Course (Prompt ထဲမှာ ထည့်ပေးရမယ့် ဖိုင်များ)



`content/courses/sample-git-basics/course.json`



```json

{

&#x20; "title": "Git Basics",

&#x20; "description": "Learn the everyday Git workflow by building a small project history.",

&#x20; "level": "beginner",

&#x20; "estimatedHours": 2,

&#x20; "tags": \["git", "tools"],

&#x20; "goal": "By the end you can create a repo, commit, branch, and push to GitHub.",

&#x20; "project": "A notes repo with a clean commit history.",

&#x20; "prerequisites": \["Comfortable using a terminal"],

&#x20; "updatedAt": "2026-12-04",

&#x20; "status": "published",

&#x20; "language": "my"

}

```



`content/courses/sample-git-basics/01-your-first-commit.md`



````markdown

\---

title: Your first commit

summary: Create a repository and save your first snapshot.

minutes: 10

objectives:

&#x20; - Initialize a repository

&#x20; - Stage and commit a file

\---



\## Why commits matter



A commit is a saved snapshot you can return to at any time.



```bash title="terminal"

mkdir notes \&\& cd notes

git init

echo "# My notes" > README.md

git add README.md

git commit -m "docs: add readme"

```



> \[!TIP]

> Write commit messages in the imperative: "add readme", not "added readme".



> \[!EXERCISE]

> Create a second file, stage it, and commit it with a clear message.



> \[!SOLUTION]

> `echo "todo" > todo.md \&\& git add todo.md \&\& git commit -m "docs: add todo"`



```quiz

{

&#x20; "question": "Which command saves a snapshot of staged changes?",

&#x20; "options": \["git add", "git commit", "git push"],

&#x20; "answer": 1,

&#x20; "explanation": "git add stages changes; git commit records them as a snapshot."

}

```

````

