import '@testing-library/jest-dom/vitest';
import {afterEach, vi} from 'vitest';
import {cleanup} from '@testing-library/react';

afterEach(() => {
  cleanup();
});

// jsdom does not implement IntersectionObserver, which App uses to drive
// scroll-reveal animations. Provide a no-op stub so the component can mount.
class IntersectionObserverStub implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin: string = '';
  readonly thresholds: ReadonlyArray<number> = [];
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

vi.stubGlobal('IntersectionObserver', IntersectionObserverStub);

// jsdom does not implement scrollIntoView, used by the smooth-scroll handler.
Element.prototype.scrollIntoView = vi.fn();
