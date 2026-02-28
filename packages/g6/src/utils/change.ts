import { groupBy } from '@antv/util';
import { ChangeType } from '../constants';
import type { DataAdded, DataChange, DataChanges, DataRemoved, DataUpdated, ID } from '../types';
import { idOf } from './id';

/**
 * <zh/> 对数据操作进行约简
 *
 * <en/> Reduce data changes
 * @param changes - <zh/> 数据操作 | <en/> data changes
 * @returns <zh/> 约简后的数据操作 | <en/> reduced data changes
 */
export function reduceDataChanges(changes: DataChange[]): DataChange[] {
  const results = {
    Added: new Map<ID, DataAdded>(),
    Updated: new Map<ID, DataUpdated>(),
    Removed: new Map<ID, DataRemoved>(),
  };

  changes.forEach((change) => {
    const { type, value } = change;
    const id = idOf(value);

    

/**
 * <zh/> 对数据操作进行分类
 *
 * <en/> Classify data changes
 * @param changes - <zh/> 数据操作 | <en/> data changes
 * @returns <zh/> 分类后的数据操作 | <en/> classified data changes
 */
export function groupByChangeType(changes: DataChange[]): DataChanges {
  const {
    NodeAdded = [],
    NodeUpdated = [],
    NodeRemoved = [],
    EdgeAdded = [],
    EdgeUpdated = [],
    EdgeRemoved = [],
    ComboAdded = [],
    ComboUpdated = [],
    ComboRemoved = [],
  } = groupBy(changes, (change) => change.type) as unknown as Record<`${ChangeType}`, DataChange[]>;

  return {
    add: {
      nodes: NodeAdded,
      edges: EdgeAdded,
      combos: ComboAdded,
    },
    update: {
      nodes: NodeUpdated,
      edges: EdgeUpdated,
      combos: ComboUpdated,
    },
    remove: {
      nodes: NodeRemoved,
      edges: EdgeRemoved,
      combos: ComboRemoved,
    },
  } as DataChanges;
}
