# Solution: MCP Tool Server

## Approach

Minimal in-memory MCP tool registry.

## Key concepts

- **MCP**: Model Context Protocol for tools/resources.
- **stdio transport**: Common MCP transport for local tools.

## Code highlights

- `return [{ name: 'echo', description: 'Echo text back' }];` — **return** — Returns the computed result to the caller. Registry with echo; structured content response.
- `return { content: [{ type: 'text', text }] };` — **return** — Returns the computed result to the caller. Registry with echo; structured content response.

## Solution code

```python
export class McpServer {
  listTools() {
    return [{ name: 'echo', description: 'Echo text back' }];
  }

  callTool(name: string, args: Record<string, unknown>) {
    if (name !== 'echo') throw new Error('unknown tool');
    const text = String(args.text ?? '');
    return { content: [{ type: 'text', text }] };
  }
}
```

## Walkthrough

Registry with echo; structured content response.

## Common mistakes

- No tool schema
- Arbitrary code execution

## Stretch goals

- @modelcontextprotocol/sdk
- Resource providers
