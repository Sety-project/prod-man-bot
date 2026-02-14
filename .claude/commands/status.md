Show the current project status.

1. Identify the active project(s) in `projects/`. If multiple projects exist, list all with their current step.
2. For the most recently active project, read `debate-log.md` to determine pipeline progress.
3. Output the status in this format:

```
Project: [name]
Slug: [project-slug]
Current step: [step number and name]
Completed steps: [list]
Outstanding conditions: [any unresolved conditions from debates or Shark Tank panel]
Outstanding questions: [any unresolved escalations requiring user input]
Next action: [specific thing that must happen to advance]
```

4. If there are no active projects, say so and suggest using `/new-project [idea]` to start one.
