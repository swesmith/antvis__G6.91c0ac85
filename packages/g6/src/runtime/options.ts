import type { GraphOptions } from '../spec';

/**
 * <zh/> 基于用户传入的配置，推断出最终的配置
 *
 * <en/> Infer the final configuration based on the configuration passed by the user
 * @param options - <zh/> 用户传入的配置 | <en/> Configuration passed by the user
 * @returns <zh/> 最终的配置 | <en/> Final configuration
 */
export function inferOptions(options: GraphOptions): GraphOptions {
  const flow = [inferLayoutOptions];
  return flow.reduce((acc, infer) => infer(acc), options);
}

/**
 * <zh/> 推断布局配置
 *
 * <en/> Infer layout configuration
 * @param options - <zh/> 用户传入的配置 | <en/> Configuration passed by the user
 * @returns <zh/> 最终的配置 | <en/> Final configuration
 */
function inferLayoutOptions(options: GraphOptions): GraphOptions {
  if (!options.layout) return options;
  
  if ('preLayout' in options.layout) return options;

  
