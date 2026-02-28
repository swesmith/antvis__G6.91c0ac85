import { COMBO_KEY } from '../constants';
import type { DrawContext } from '../runtime/element';
import type { ComboData } from '../spec';
import { isCollapsed } from '../utils/collapsibility';
import { getSubgraphRelatedEdges } from '../utils/edge';
import { idOf } from '../utils/id';
import { BaseTransform } from './base-transform';
import type { DrawData } from './types';
import { reassignTo } from './utils';

/**
 * <zh/> 处理组合的收起和展开
 *
 * <en/> Process the collapse and expand of combos
 */
export class CollapseExpandCombo extends BaseTransform {
  public beforeDraw(input: DrawData, context: DrawContext): DrawData {
    if (context.stage === 'visibility') return input;
    if (!this.context.model.model.hasTreeStructure(COMBO_KEY)) return input;

    const { model } = this.context;
    const { add, update } = input;
    // combo 添加和更新的顺序为先子后父，因此采用倒序遍历
    // The order of adding and updating combos is first child and then parent, so reverse traversal is used
    const combos = [...input.update.combos.entries(), ...input.add.combos.entries()];
    while (combos.length) {
      const [id, combo
}
