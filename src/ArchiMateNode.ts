export type ArchiMateNodeCategory = 'Motivation' | 'Strategy' | 'Business' | 'Application' | 'Technology';

export interface ArchiMateNode {
  id: string;
  type: string; // e.g. 'Business:Actor'
  label: string;
  properties?: Record<string, any>;
}
