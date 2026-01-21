interface BroadcastPayload {
	invoice_id: string;
	message: any;
}

export class WebSocketDurableObject {
	state: DurableObjectState;
	connections: Map<string, WebSocket>;

	constructor(state: DurableObjectState) {
		this.state = state;
		this.connections = new Map();
	}

	async fetch(request: Request) {
		const url = new URL(request.url);

		if (url.pathname === '/websocket') {
			const upgradeHeader = request.headers.get('Upgrade');
			if (upgradeHeader !== 'websocket') {
				return new Response('Expected WebSocket Upgrade', { status: 400 });
			}

			const invoiceId = url.searchParams.get('invoice_id');
			if (!invoiceId) {
				return new Response('Missing invoice_id', { status: 400 });
			}

			const [client, server] = Object.values(new WebSocketPair());
			server.accept();

			this.connections.set(invoiceId, server);

			server.addEventListener('close', () => {
				this.connections.delete(invoiceId);
			});

			return new Response(null, { status: 101, webSocket: client });
		}

		if (url.pathname === '/broadcast' && request.method === 'POST') {
			const data = await request.json();
			const { invoice_id, message } = data as BroadcastPayload;

			await this.broadcastToInvoice(invoice_id, message);
			return new Response('Message Broadcasted', { status: 200 });
		}

		return new Response('Not Found', { status: 404 });
	}

	async broadcastToInvoice(invoiceId: string, message: any) {
		const client = this.connections.get(invoiceId);
		if (client) {
			client.send(message);
		} else {
			console.warn(`No connection found for invoice_id: ${invoiceId}`);
		}
	}
}
