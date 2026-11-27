declare module 'page-flip' {
  export type FlipCorner = 'top' | 'bottom';
  export type FlipSizeType = 'fixed' | 'stretch';
  export type FlipOrientation = 'portrait' | 'landscape';
  export type FlippingState = 'user_fold' | 'fold_corner' | 'flipping' | 'read';

  export interface FlipSetting {
    startPage?: number;
    size?: FlipSizeType;
    width: number;
    height: number;
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
    drawShadow?: boolean;
    flippingTime?: number;
    usePortrait?: boolean;
    startZIndex?: number;
    autoSize?: boolean;
    maxShadowOpacity?: number;
    showCover?: boolean;
    mobileScrollSupport?: boolean;
    clickEventForward?: boolean;
    useMouseEvents?: boolean;
    swipeDistance?: number;
    showPageCorners?: boolean;
    disableFlipByClick?: boolean;
  }

  export interface FlipEvent<T = unknown> {
    data: T;
    object: PageFlip;
  }

  export class PageFlip {
    constructor(inBlock: HTMLElement, setting: FlipSetting);
    on(eventName: 'flip' | 'init' | 'update', callback: (e: FlipEvent<number | { page: number; mode: FlipOrientation }>) => void): this;
    on(eventName: 'changeOrientation', callback: (e: FlipEvent<FlipOrientation>) => void): this;
    on(eventName: 'changeState', callback: (e: FlipEvent<FlippingState>) => void): this;
    off(eventName: string): void;
    loadFromHTML(items: NodeListOf<HTMLElement> | HTMLElement[]): void;
    loadFromImages(imagesHref: string[]): void;
    updateFromHtml(items: NodeListOf<HTMLElement> | HTMLElement[]): void;
    update(): void;
    clear(): void;
    destroy(): void;
    turnToPrevPage(): void;
    turnToNextPage(): void;
    turnToPage(page: number): void;
    flipNext(corner?: FlipCorner): void;
    flipPrev(corner?: FlipCorner): void;
    flip(page: number, corner?: FlipCorner): void;
    getPageCount(): number;
    getCurrentPageIndex(): number;
    getOrientation(): FlipOrientation;
    getState(): FlippingState;
    getRender(): unknown;
  }
}
