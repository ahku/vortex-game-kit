import { type ParticleForm } from '../../schema/types/index';
import { type EmitterNode, type Particle } from './emitter';
import type { LoadedImage } from './render';
/** A shape particle's size when the layer sets none. */
export declare const SHAPE_SIZE: [number, number];
/** The picture of a shape in a color, made the first time it is asked for. Undefined where there is no canvas. */
export declare function shapeImage(form: ParticleForm, color: string): LoadedImage | undefined;
/**
 * What an emitter's particles are drawn with: its shape, else its picture (`image`, the renderer's lookup). With a mix
 * of `colors`, particle `index`'s shape is in its own color (`particleColor`).
 */
export declare function particleImage(node: Pick<EmitterNode, 'form' | 'color' | 'colors' | 'seed' | 'src'>, image?: (src: string) => LoadedImage | undefined, index?: number): LoadedImage | undefined;
/**
 * How big a particle is drawn: the layer's own size, else a shape's, else one frame of a spritesheet picture (not the
 * whole sheet), else the whole picture.
 */
export declare function particleSize(node: Pick<EmitterNode, 'form' | 'size'>, loaded?: LoadedImage): [number, number];
/**
 * The part of its picture a particle shows. A spritesheet picture plays its frames from the particle's birth, as a
 * sprite layer plays them (with Random start, each particle starts on a frame of its own); `null` draws the whole
 * picture.
 */
export declare function particleCell(node: Pick<EmitterNode, 'form' | 'id'>, loaded: LoadedImage | undefined, particle: Pick<Particle, 'age' | 'index'>): {
    x: number;
    y: number;
    width: number;
    height: number;
} | null;
/**
 * The color a particle (`index`) is drawn in while its picture is not there (yet): its shape's color, or one from its
 * name.
 */
export declare const particleStandIn: (node: Pick<EmitterNode, "form" | "color" | "colors" | "seed" | "src">, fromName: (src: string) => string, index?: number) => string;
