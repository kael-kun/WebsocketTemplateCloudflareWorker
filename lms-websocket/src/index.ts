import { websocketRoutes } from './routes/websocketRoutes';
import { WebSocketDurableObject } from './durable-object';

export { WebSocketDurableObject };

export default {
	async fetch(request: Request, env: any) {
		return websocketRoutes(request, env);
	},
};
