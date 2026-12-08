// The world's thread: the page's first message is the content packs' rows, then the module runs the world.
import init, * as game from './pkg/fm_web.js';
self.onmessage = async ({ data }) => { self.onmessage = null; await init(); game.start_worker(data); };
