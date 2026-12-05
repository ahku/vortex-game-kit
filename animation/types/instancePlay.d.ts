import type { AnimationDoc } from '../../schema/types/index';
import { type StatePlay } from './pose';
import type { StateSwitches } from './stateKeys';
/**
 * The play a game would have at this moment, from the State keys' switches: the state now (followed through its Then
 * go to), its time, and the state it is fading in from. `speed` scales the time inside (0.5 plays it at half speed).
 */
export declare function statePlayAt(doc: AnimationDoc, switches: StateSwitches, speed?: number): StatePlay;
