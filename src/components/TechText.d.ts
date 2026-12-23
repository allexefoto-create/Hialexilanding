import type { ComponentType } from 'react';

declare const TechText: ComponentType<{
  text: string;
  fontWeight?: number;
  letterSpacing?: number;
  align?: 'left' | 'center' | 'right';
  sweep?: boolean;
  labels?: boolean;
}>;
export default TechText;
