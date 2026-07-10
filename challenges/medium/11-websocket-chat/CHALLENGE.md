# WebSocket Room Hub

**Difficulty:** medium  
**Topics:** websocket

## Learning goals

- Track rooms and sockets
- Broadcast to room members

## Challenge

Implement `RoomHub` with `join(room, socket)`, `leave(room, socket)`, and `broadcast(room, message)` using a Map of room → Set of sockets.

## Requirements

1. Join adds socket to room set
2. Leave removes socket
3. Broadcast calls socket.send

## Starter hint

Implement in **your own** Python project (venv + pytest) or a sandbox—e.g. `practice/medium/11-websocket-chat/`. Reference write-ups in this repo live under `challenges/medium/11-websocket-chat/` (not loaded by the app).

```python
export type SocketLike = { send: (data: string) => void };

export class RoomHub {
  // TODO
}
```

## Hints

1. Map<string, Set<SocketLike>>
2. Delete empty room sets

## Acceptance criteria

- [ ] **Join then broadcast reaches socket**
  Check that: Join then broadcast reaches socket

- [ ] **Leave stops delivery**
  Check that: Leave stops delivery

- [ ] **Multiple rooms isolated**
  Check that: Multiple rooms isolated

## Resources

- [websocket – docs](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
