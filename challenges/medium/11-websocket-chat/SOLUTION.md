# Solution: WebSocket Room Hub

## Approach

Map room names to Sets; iterate on broadcast.

## Key concepts

- **Room**: Named channel for targeted fan-out.
- **Backpressure**: Slow clients may need queue limits.


## Solution code

```python
export type SocketLike = { send: (data: string) => void };

export class RoomHub {
  private rooms = new Map<string, Set<SocketLike>>();

  join(room: string, socket: SocketLike): void {
    if (!this.rooms.has(room)) this.rooms.set(room, new Set());
    this.rooms.get(room)!.add(socket);
  }

  leave(room: string, socket: SocketLike): void {
    const set = this.rooms.get(room);
    if (!set) return;
    set.delete(socket);
    if (set.size === 0) this.rooms.delete(room);
  }

  broadcast(room: string, message: string): void {
    const set = this.rooms.get(room);
    if (!set) return;
    for (const socket of set) socket.send(message);
  }
}
```

## Walkthrough

Sets per room; broadcast iterates members.

## Common mistakes

- Leaking sockets after disconnect
- Global broadcast only

## Stretch goals

- JSON envelope with type field
- Auth per room
