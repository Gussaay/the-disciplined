// MoveNet singlepose-lightning weights (Apache-2.0, Google), shipped
// as base64 text in parts because the repo push route carries text
// files only, in bounded sizes. Decoded and loaded from memory in
// pages/PushupAlarm.jsx — the model runs on the phone; no frame or
// weight ever leaves the device.
import { W1 } from './movenetWeights1.js';
import { W2 } from './movenetWeights2.js';
import { W3 } from './movenetWeights3.js';
import { W4 } from './movenetWeights4.js';
import { W5 } from './movenetWeights5.js';

export const MOVENET_WEIGHTS_B64 = W1 + W2 + W3 + W4 + W5;
