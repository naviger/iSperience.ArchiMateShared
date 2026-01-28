import { ArchiMateNode } from './ArchiMateNode';
import { ArchiMateEdge } from './ArchiMateEdge';

export interface ArchiMateGraph {
  nodes: ArchiMateNode[];
  edges: ArchiMateEdge[];
}
