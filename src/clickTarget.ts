// Use the same box on both sides, including clicks on a child icon or label.
export function clickTarget(node: Node | null): Element | null {
  const element = node?.nodeType === 3
    ? node.parentElement
    : node?.nodeType === 1 ? node as Element : null;
  return element?.closest(
    'button, summary, a[href], input, select, textarea, [role="button"], [role="link"]',
  ) ?? element;
}
