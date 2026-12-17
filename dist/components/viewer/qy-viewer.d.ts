import { QyElement } from '../../base/qy-element.js';
import { MediaItemInput } from '@c4h/chuci';
/** Wrapper preserving the public qy-viewer interface. */
export declare class QyViewer extends QyElement {
    private _currentSlideIndex;
    private _currentType;
    private ccViewer?;
    private items;
    static get observedAttributes(): string[];
    get currentSlideIndex(): number | undefined;
    set currentSlideIndex(value: number | undefined);
    get currentType(): string | undefined;
    set currentType(value: string | undefined);
    attributeChangedCallback(name: string, oldVal: string | null, newVal: string | null): void;
    /**
     * Open the viewer. Each item needs `url` and `type`; other fields are optional.
     * The 1.x form `open(url, type, attributes)` rejects with a `TypeError` (this method is async).
     */
    open(items: MediaItemInput[], index: number, opts?: {
        loop?: boolean;
    }): Promise<void>;
    close(): void;
    protected firstUpdated(): void;
    protected render(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        'qy-viewer': QyViewer;
    }
}
