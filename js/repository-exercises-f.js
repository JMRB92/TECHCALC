/* TECHCALC incremento F. Cuatro bloques independientes; todos disponen de pruebas. */
import {TYPES_F10,exerciseF10} from './repository-exercises-f10.js';
import {TYPES_F11,exerciseF11} from './repository-exercises-f11.js';
import {TYPES_F12,exerciseF12} from './repository-exercises-f12.js';
import {TYPES_F13,exerciseF13} from './repository-exercises-f13.js';
export const REPOSITORY_TYPES_F=[...TYPES_F10,...TYPES_F11,...TYPES_F12,...TYPES_F13];
export function repositoryExerciseF(id,seed){
 if(id.startsWith('libro-f-b10-'))return exerciseF10(id,seed);
 if(id.startsWith('libro-f-b11-'))return exerciseF11(id,seed);
 if(id.startsWith('libro-f-b12-'))return exerciseF12(id,seed);
 if(id.startsWith('libro-f-b13-'))return exerciseF13(id,seed);
 throw Error('Ejercicio documental F no registrado');
}
