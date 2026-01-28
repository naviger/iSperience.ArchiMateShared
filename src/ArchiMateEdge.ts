export type ArchiMateEdgeType =
  | 'Composition'
  | 'Aggregation'
  | 'Assignment'
  | 'Realization'
  | 'Serving'
  | 'Access'
  | 'Influence';

export interface ArchiMateEdge {
  id: string;
  type: ArchiMateEdgeType;
  source: string; // node id
  target: string; // node id
  properties?: Record<string, any>;
}
