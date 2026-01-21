import { WebsocketController } from '../controller/websocketController';

const controller = new WebsocketController();

export async function websocketRoutes(request: Request, env: any) {
	const url = new URL(request.url);

	if (url.pathname === '/websocket') {
		return controller.handleWebsocket(request, env);
	}

	if (url.pathname === '/webhook' && request.method === 'POST') {
		return controller.handleWebhook(request, env);
	}

	return new Response('Not Found', { status: 404 });
}
