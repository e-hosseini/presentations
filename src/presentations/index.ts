import type { ComponentType } from 'react';
import {
  AiSafetyGovernance,
  Preview as AiSafetyGovernancePreview,
  meta as aiSafetyGovernanceMeta,
} from './ai-safety-governance';

export type PresentationMeta = {
  slug: string;
  title: string;
  description: string;
};

export type Presentation = PresentationMeta & {
  Component: ComponentType;
  /** First slide component, shown as a thumbnail on the home page. */
  Preview: ComponentType;
};

export const presentations: Presentation[] = [
  {
    ...aiSafetyGovernanceMeta,
    Component: AiSafetyGovernance,
    Preview: AiSafetyGovernancePreview,
  },
];

export function getPresentation(slug: string): Presentation | undefined {
  return presentations.find((p) => p.slug === slug);
}
