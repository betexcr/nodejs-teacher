# Solution: Multi-Agent Orchestrator

## Approach

Registry + first capable agent.

## Key concepts

- **Orchestrator**: Coordinates specialist agents.
- **Planner/worker**: Split planning from execution.

## Code highlights

- `return { agent: agent.name, result };` — **return** — Returns the computed result to the caller. Find handler; run; wrap with agent name.

## Solution code

```python
export type Task = { type: string; payload: unknown };
export type Agent = { name: string; canHandle: (task: Task) => boolean; run: (task: Task) => Promise<unknown> };

export class Orchestrator {
  private agents: Agent[] = [];

  register(agent: Agent) {
    this.agents.push(agent);
  }

  async run(task: Task) {
    const agent = this.agents.find((a) => a.canHandle(task));
    if (!agent) throw new Error('no agent for task');
    const result = await agent.run(task);
    return { agent: agent.name, result };
  }
}
```

## Walkthrough

Find handler; run; wrap with agent name.

## Common mistakes

- Hard-coded switch
- No timeout per agent

## Stretch goals

- Human-in-the-loop
- Parallel fan-out
