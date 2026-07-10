import { challenge } from './helpers.mjs';

export const veryHardChallenges = [
  challenge({
    slug: "mcp-server",
    title: "MCP Tool Server",
    difficulty: "very-hard",
    topics: ["mcp","ai"],
    goals: ["List tools","Handle echo tool call"],
    description: "Sketch `McpServer` with `listTools()` returning `[{ name: \"echo\", description: \"...\" }]` and `callTool(name, args)` returning `{ content: [{ type: \"text\", text }] }` for echo.",
    requirements: ["echo returns args.text","Unknown tool throws","listTools metadata"],
    starter: "export class McpServer {\n  listTools() {\n    throw new Error('Not implemented');\n  }\n\n  callTool(name: string, args: Record<string, unknown>) {\n    throw new Error('Not implemented');\n  }\n}",
    hints: ["switch name","return MCP content shape"],
    acceptance: ["Lists echo","Echo works","Unknown errors"],
    solutionApproach: "Minimal in-memory MCP tool registry.",
    concepts: [{"term":"MCP","detail":"Model Context Protocol for tools/resources."},{"term":"stdio transport","detail":"Common MCP transport for local tools."}],
    solution: "export class McpServer {\n  listTools() {\n    return [{ name: 'echo', description: 'Echo text back' }];\n  }\n\n  callTool(name: string, args: Record<string, unknown>) {\n    if (name !== 'echo') throw new Error('unknown tool');\n    const text = String(args.text ?? '');\n    return { content: [{ type: 'text', text }] };\n  }\n}",
    walkthrough: "Registry with echo; structured content response.",
    mistakes: ["No tool schema","Arbitrary code execution"],
    stretch: ["@modelcontextprotocol/sdk","Resource providers"]
  }),

  challenge({
    slug: "production-rag",
    title: "Production RAG Query",
    difficulty: "very-hard",
    topics: ["rag","ai"],
    goals: ["Retrieve top-k chunks","Answer with citations"],
    description: "Implement `answer(question, retrieve, llm)` calling `retrieve(question, k)` then formatting prompt with numbered sources; return `{ answer, citations }`.",
    requirements: ["Uses top 3 chunks","Citations include chunk ids","llm is injected"],
    starter: "export type Chunk = { id: string; text: string };\n\nexport async function answer(\n  question: string,\n  retrieve: (q: string, k: number) => Promise<Chunk[]>,\n  llm: (prompt: string) => Promise<string>,\n): Promise<{ answer: string; citations: string[] }> {\n  throw new Error('Not implemented');\n}",
    hints: ["const chunks = await retrieve(question, 3)","map ids to citations"],
    acceptance: ["Returns answer string","Citations array","Retrieve called"],
    solutionApproach: "Retrieve → build prompt with sources → llm.",
    concepts: [{"term":"RAG","detail":"Retrieval augmented generation."},{"term":"Citation","detail":"Ground answers in sources."}],
    solution: "export type Chunk = { id: string; text: string };\n\nexport async function answer(\n  question: string,\n  retrieve: (q: string, k: number) => Promise<Chunk[]>,\n  llm: (prompt: string) => Promise<string>,\n): Promise<{ answer: string; citations: string[] }> {\n  const chunks = await retrieve(question, 3);\n  const context = chunks.map((c, i) => `[${i + 1}] (${c.id}) ${c.text}`).join('\\n');\n  const prompt = `Answer using sources:\\n${context}\\n\\nQ: ${question}`;\n  const text = await llm(prompt);\n  return { answer: text, citations: chunks.map((c) => c.id) };\n}",
    walkthrough: "Retrieve k=3; numbered context; collect ids as citations.",
    mistakes: ["No citation ids","Hallucinating without retrieve"],
    stretch: ["Reranker step","Hybrid BM25 + vector"]
  }),

  challenge({
    slug: "multi-agent",
    title: "Multi-Agent Orchestrator",
    difficulty: "very-hard",
    topics: ["agents","ai"],
    goals: ["Route tasks to specialist agents","Aggregate results"],
    description: "Implement `Orchestrator` with `register(agent)` and `run(task)` picking agent where `agent.canHandle(task)` and returning `{ agent: name, result }`.",
    requirements: ["First matching agent wins","No match throws","Agent name in response"],
    starter: "export type Task = { type: string; payload: unknown };\nexport type Agent = { name: string; canHandle: (task: Task) => boolean; run: (task: Task) => Promise<unknown> };\n\nexport class Orchestrator {\n  private agents: Agent[] = [];\n\n  register(agent: Agent) {\n    this.agents.push(agent);\n  }\n\n  async run(task: Task) {\n    throw new Error('Not implemented');\n  }\n}",
    hints: ["find agent.canHandle","await agent.run"],
    acceptance: ["Routes correctly","Unknown task errors","Returns agent name"],
    solutionApproach: "Registry + first capable agent.",
    concepts: [{"term":"Orchestrator","detail":"Coordinates specialist agents."},{"term":"Planner/worker","detail":"Split planning from execution."}],
    solution: "export type Task = { type: string; payload: unknown };\nexport type Agent = { name: string; canHandle: (task: Task) => boolean; run: (task: Task) => Promise<unknown> };\n\nexport class Orchestrator {\n  private agents: Agent[] = [];\n\n  register(agent: Agent) {\n    this.agents.push(agent);\n  }\n\n  async run(task: Task) {\n    const agent = this.agents.find((a) => a.canHandle(task));\n    if (!agent) throw new Error('no agent for task');\n    const result = await agent.run(task);\n    return { agent: agent.name, result };\n  }\n}",
    walkthrough: "Find handler; run; wrap with agent name.",
    mistakes: ["Hard-coded switch","No timeout per agent"],
    stretch: ["Human-in-the-loop","Parallel fan-out"]
  }),

  challenge({
    slug: "distributed-scheduler",
    title: "Distributed Scheduler",
    difficulty: "very-hard",
    topics: ["distributed"],
    goals: ["Lease tasks to workers","Skip duplicate task ids"],
    description: "Implement `Scheduler` with `schedule(task)` storing `{ id, runAt }` and `poll(now)` returning due tasks not yet leased, marking leased until `ack(id)`.",
    requirements: ["Future tasks not returned","Duplicate schedule ignored","ack releases lease"],
    starter: "export type ScheduledTask = { id: string; runAt: number; payload: unknown };\n\nexport class Scheduler {\n  // TODO\n}",
    hints: ["Set leased ids","filter runAt <= now"],
    acceptance: ["Due tasks returned","Future skipped","Duplicate id ignored"],
    solutionApproach: "In-memory store with lease set.",
    concepts: [{"term":"Lease","detail":"Prevents double execution."},{"term":"Cron","detail":"Time-based scheduling patterns."}],
    solution: "export type ScheduledTask = { id: string; runAt: number; payload: unknown };\n\nexport class Scheduler {\n  private tasks = new Map<string, ScheduledTask>();\n  private leased = new Set<string>();\n\n  schedule(task: ScheduledTask): void {\n    if (this.tasks.has(task.id)) return;\n    this.tasks.set(task.id, task);\n  }\n\n  poll(now: number): ScheduledTask[] {\n    const due: ScheduledTask[] = [];\n    for (const task of this.tasks.values()) {\n      if (task.runAt > now || this.leased.has(task.id)) continue;\n      this.leased.add(task.id);\n      due.push(task);\n    }\n    return due;\n  }\n\n  ack(id: string): void {\n    this.leased.delete(id);\n    this.tasks.delete(id);\n  }\n}",
    walkthrough: "Map tasks; poll marks lease; ack clears.",
    mistakes: ["No lease → duplicate work","Clock skew ignored"],
    stretch: ["Redis ZSET scheduler","Visibility timeout"]
  }),

  challenge({
    slug: "event-sourcing-cqrs",
    title: "Event Sourcing + CQRS",
    difficulty: "very-hard",
    topics: ["cqrs"],
    goals: ["Append events","Rebuild read model"],
    description: "Implement `EventStore` with `append(streamId, event)` and `fold(streamId, initial, reducer)` replaying events for account balance (Deposit/Withdraw).",
    requirements: ["Events immutable","Withdraw prevents overdraft","fold returns state"],
    starter: "export type DomainEvent = { type: 'Deposit'; amount: number } | { type: 'Withdraw'; amount: number };\nexport type AccountState = { balance: number };\n\nexport class EventStore {\n  // TODO\n}",
    hints: ["Map streamId → events[]","reducer checks balance on Withdraw"],
    acceptance: ["Replay balance correct","Overdraft blocked","Append only"],
    solutionApproach: "Append-only log per stream; fold with reducer.",
    concepts: [{"term":"Event sourcing","detail":"State is derived from event log."},{"term":"CQRS","detail":"Separate write and read models."}],
    solution: "export type DomainEvent = { type: 'Deposit'; amount: number } | { type: 'Withdraw'; amount: number };\nexport type AccountState = { balance: number };\n\nexport class EventStore {\n  private streams = new Map<string, DomainEvent[]>();\n\n  append(streamId: string, event: DomainEvent): void {\n    const list = this.streams.get(streamId) ?? [];\n    list.push(event);\n    this.streams.set(streamId, list);\n  }\n\n  fold(streamId: string, initial: AccountState, reducer: (s: AccountState, e: DomainEvent) => AccountState): AccountState {\n    return (this.streams.get(streamId) ?? []).reduce(reducer, initial);\n  }\n}\n\nexport function accountReducer(state: AccountState, event: DomainEvent): AccountState {\n  if (event.type === 'Deposit') return { balance: state.balance + event.amount };\n  if (event.amount > state.balance) throw new Error('overdraft');\n  return { balance: state.balance - event.amount };\n}",
    walkthrough: "Append events; fold with reducer enforcing rules.",
    mistakes: ["Updating state in place","No snapshot for long streams"],
    stretch: ["Projections table","Optimistic concurrency version"]
  })
];
