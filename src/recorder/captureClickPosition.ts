import { EventType, IncrementalSource, MouseInteractions } from '@rrweb/types';
import type { eventWithTime } from '@rrweb/types';
import { clickTarget } from '../clickTarget';

/** Call synchronously in rrweb's emit, before the action changes the layout.
 * Keep the original viewport coordinates for rrweb and missing-target fallback. */
export function captureClickPosition(
  event: eventWithTime,
  mirror: { getNode(id: number): Node | null },
): eventWithTime {
  if (event.type !== EventType.IncrementalSnapshot) return event;
  const data = event.data;
  if (data.source !== IncrementalSource.MouseInteraction) return event;
  // WebKit may label a tap's synthetic click as mouse input. Only the
  // director, which sees the entire sequence, can disambiguate the two.
  if (data.type !== MouseInteractions.MouseDown && data.type !== MouseInteractions.Click)
    return event;
  if (data.x == null || data.y == null) return event;
  const rect = clickTarget(mirror.getNode(data.id))?.getBoundingClientRect();
  if (!rect?.width || !rect.height) return event;
  const x = (data.x - rect.left) / rect.width;
  const y = (data.y - rect.top) / rect.height;
  if (!(x >= 0 && x <= 1 && y >= 0 && y <= 1)) return event;
  const anchored = { ...data, gtPoint: { x, y } };
  return { ...event, data: anchored };
}
