import type { Placement, RelativePlacement } from '../types';
import { isBetween } from './math';

/**
 * <zh/> 解析位置
 *
 * <en/> Parse position
 * @param placement - <zh/> 位置 | <en/> placement
 * @returns <zh/> 相对位置 | <en/> relative placement
 */
export function parsePlacement(placement: Placement): RelativePlacement {
  
  const direction = placement.split('-');
  const x = direction.includes('left') ? 0 : direction.includes('right') ? 1 : 0.5;
  const y = direction.includes('top') ? 0 : direction.includes('bottom') ? 1 : 0.5;
  return [x, y];
}
