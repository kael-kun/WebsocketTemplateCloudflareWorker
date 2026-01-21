import { BroadcastPayload } from '../type';

export class WebsocketController {
	async handleWebsocket(request: Request, env: any) {
		const url = new URL(request.url);
		const invoiceId = url.searchParams.get('invoice_id') || 'default-invoice';
		const id = env.WEBSOCKET_CRS.idFromName(invoiceId);
		const stub = env.WEBSOCKET_CRS.get(id);

		return stub.fetch(request);
	}

	async handleWebhook(request: Request, env: any) {
		const data = await request.json();
		const { invoice_id, message } = data as BroadcastPayload;

		console.log('Received Webhook:', { invoice_id, message });

		const id = env.WEBSOCKET_CRS.idFromName(invoice_id);
		const stub = env.WEBSOCKET_CRS.get(id);
		return stub.fetch(
			new Request('https://internal/broadcast', {
				method: 'POST',
				body: JSON.stringify({ invoice_id, message }),
			})
		);
	}
}
