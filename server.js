import worker from './worker.js';
import { startRenderServer } from './src/render-runtime.js';

await startRenderServer(worker, process.cwd());
