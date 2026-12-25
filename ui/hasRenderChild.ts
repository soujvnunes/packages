type RenderChild = { children: (...args: never[]) => unknown }
export const hasRenderChild = <Props extends { children?: unknown }>(
  props: Props,
): props is Extract<Props, RenderChild> => typeof props.children === 'function'
