import { type WorldMapDoc } from './worldMapDoc';
export interface AltaPicture {
    /** The index into the document's `pictures` this data belongs to. */
    index: number;
    /** A `data:` URL as the file stored it. */
    dataUrl: string;
}
export interface PlaceCandidate {
    /** The label's text. */
    name: string;
    /** A large spaced-out label (a region or a sea) rather than a town. */
    region: boolean;
    /** Where its middle is, in map units. */
    x: number;
    y: number;
    /** The id of the label in the document. */
    label: number;
    /**
     * The label of the region this one lies in: the region label drawn on the same stretch of land. A town is nested
     * under it in the library (Western Realms › Cindoris). Absent for regions and for labels on land with no region label.
     */
    parentLabel?: number;
}
export interface AltaImport {
    doc: WorldMapDoc;
    pictures: AltaPicture[];
    candidates: PlaceCandidate[];
    /** What was not brought across: object type to how many. */
    skipped: Record<string, number>;
}
export type AltaImportResult = ({
    ok: true;
} & AltaImport) | {
    ok: false;
    error: 'not_alta' | 'invalid' | 'too_large';
    message?: string;
};
export declare function importAltaProject(input: unknown): AltaImportResult;
