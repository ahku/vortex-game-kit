import type { AnimationDoc } from '../../schema/types/index';
import type { Pose } from './pose';
import { type Canvas2DLike, type RenderOptions } from './render';
export declare function renderAnimation(ctx: Canvas2DLike, doc: AnimationDoc, pose: Pose, options?: RenderOptions & {
    webgl?: boolean;
}): 'webgl' | 'canvas';
