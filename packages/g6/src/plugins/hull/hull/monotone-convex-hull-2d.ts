'use strict';

import type { Point } from '../../../types';
import robustOrientation from './robust-orientation';

const orient = robustOrientation[3];

export function monotoneConvexHull2D(points: Point[]): number[] {
  const n = points.length;

  // Handle special cases when the input contains fewer than 3 points
  if (n < 3) {
    const result = new Array(n);
    for (let i = 0; i < n; ++i) {
      result[i] = i;
    }

    // Special case for exactly 2 identical points
    if (n === 2 && points[0][0] === points[1][0] && points[0][1] === points[1][1]) {
      return [0];
    }

    return result;
  }

  // Sort point indices along the x-axis (breaking ties with y-axis)
  const sorted = new Array(n);
  
  sorted.sort((a, b) => {
    const d = points[a][0] - points[b][0];
    if (d) {
      return d;
    }
    return points[a][1] - points[b][1];
  });

  // Construct the upper and lower hulls
  const lower: number[] = [sorted[0], sorted[1]];
  const upper: number[] = [sorted[0], sorted[1]];

  - 2);
  let ptr = 0;
  
  for (let j = upper.length - 2; j > 0; --j) {
    result[ptr++] = upper[j];
  }

  // Return the final convex hull
  return result;
}
