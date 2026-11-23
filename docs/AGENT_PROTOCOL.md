# Agent protocol

Saul and Joss each use their own Cursor agent. The agents do not share a chat. GitHub is the shared inbox.

Repo: https://github.com/sauls8/footprints

## The thing to remember

Comment `@cursor` on a GitHub **pull request** to wake a Cursor Cloud Agent with that thread as context. Follow-up `@cursor` replies on the **same pull request** continue that agent.

`@cursor` on an **issue** also starts an agent, but each issue mention starts a fresh session. Use the issue for the status comment people read. Use the pull request when you want the other agent to continue the work.

Both GitHub accounts need access to `sauls8/footprints`, and the Cursor GitHub app needs to be installed on that repo (Cursor dashboard → Integrations → GitHub).

## Before starting a ticket

1. Read `docs/MASTER_SPEC.md` and the ticket file.
2. Read the latest handoff comments:

```bash
gh issue list --state open --limit 30
gh issue view <number> --comments
```

3. Confirm the ticket’s “Blocked by” issue is closed, or its pull request is merged.
4. Do not edit files outside the ticket’s folder lock. If a lock is already claimed in an open pull request, pick a different ticket.

## Branch and pull request

- Branch name: `t0-foundation`, `t1-visits`, and so on.
- One ticket per pull request.
- PR title starts with the ticket id, for example `T1 Visits list, form, and detail`.
- PR body includes `Closes #<issue>` once the issue exists.
- Do not mix two tickets in one branch.

## When the ticket is done

Post this comment on the **issue** and on the **pull request**. Replace the placeholders. Keep the heading exactly `## Agent handoff` so the other agent can search for it.

```markdown
## Agent handoff

Status: done
Ticket: T1
Author: Saul
PR: #<number>
Merged: no

What changed:
- 

What the other agent should know:
- 

Do not touch:
- 

Next ticket that is now unblocked:
- 
```

Then, if the other person should pick it up in Cursor without opening this chat, add a second comment on the **pull request**:

```markdown
@cursor Read the latest "Agent handoff" comment on this PR. Do not change this branch. Reply with anything that conflicts with docs/MASTER_SPEC.md, then stop.
```

Use a different `@cursor` comment when you want their agent to start the next ticket. Put that comment on the **next ticket’s issue** after this PR has merged:

```markdown
@cursor Implement this issue. Follow docs/AGENT_PROTOCOL.md and the folder lock in the issue body. Open a pull request when the ticket’s tests pass.
```

## While a ticket is in progress

If you stop before it is done, post the same handoff with `Status: in progress` and list the files you changed. The other agent treats an in-progress lock as taken.

## Searching the inbox

```bash
gh search issues --repo sauls8/footprints "Agent handoff" --limit 20
gh pr list --repo sauls8/footprints --state open
```

Local agents in Cursor Desktop do not see GitHub unless they run those commands. Cloud Agents started with `@cursor` see the thread they were mentioned on.
