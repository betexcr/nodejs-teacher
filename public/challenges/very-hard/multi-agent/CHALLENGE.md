# Multi-Agent Orchestrator

**Difficulty:** very-hard  
**Topics:** agents, ai

## Learning goals

- Route tasks to specialist agents
- Aggregate results

## Challenge

Implement `Orchestrator` with `register(agent)` and `run(task)` picking agent where `agent.canHandle(task)` and returning `{ agent: name, result }`.

## Requirements

1. First matching agent wins
2. No match throws
3. Agent name in response

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/very-hard/multi-agent/`. Reference write-ups in this repo live under `challenges/very-hard/multi-agent/` (not loaded by the app).

```python
export type Task = { type: string; payload: unknown };
export type Agent = { name: string; canHandle: (task: Task) => boolean; run: (task: Task) => Promise<unknown> };

export class Orchestrator {
  private agents: Agent[] = [];

  register(agent: Agent) {
    this.agents.push(agent);
  }

  async run(task: Task) {
    throw new Error('Not implemented');
  }
}
```

## Hints

1. find agent.canHandle
2. await agent.run

## Acceptance criteria

- [ ] **Routes correctly**
  Check that: Routes correctly

- [ ] **Unknown task errors**
  Check that: Unknown task errors

- [ ] **Returns agent name**
  Check that: Returns agent name

## Resources

- [Node.js docs](https://nodejs.org/docs/latest/api/)
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
