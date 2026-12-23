import type { ComponentType } from 'react';

declare const Lanyard: ComponentType<{
  frontImage: string;
  backImage: string;
  strapImage: string;
  strapColor: string;
  cardColor: string;
  size: number;
  strapLength: number;
  breeze: number;
  onReady: () => void;
}>;
export default Lanyard;
