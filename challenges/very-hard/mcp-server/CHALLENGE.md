# MCP Tool Server

**Difficulty:** very-hard  
**Topics:** mcp, ai

## Learning goals

- List tools
- Handle echo tool call

## Challenge

Sketch `McpServer` with `listTools()` returning `[{ name: "echo", description: "..." }]` and `callTool(name, args)` returning `{ content: [{ type: "text", text }] }` for echo.

## Requirements

1. echo returns args.text
2. Unknown tool throws
3. listTools metadata

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/very-hard/mcp-server/`. Reference write-ups in this repo live under `challenges/very-hard/mcp-server/` (not loaded by the app).

```python
export class McpServer {
  listTools() {
    throw new Error('Not implemented');
  }

  callTool(name: string, args: Record<string, unknown>) {
    throw new Error('Not implemented');
  }
}
```

## Hints

1. switch name
2. return MCP content shape

## Acceptance criteria

- [ ] **Lists echo**
  Check that: Lists echo

- [ ] **Echo works**
  Check that: Echo works

- [ ] **Unknown errors**
  Check that: Unknown errors

## Resources

- [mcp – docs](https://modelcontextprotocol.io/)
