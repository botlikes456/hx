export interface RemoteOrder {
	id: string;
	name: string;
}

export class OrderRemote {
	static fetchOrders = async (keyword: string): Promise<RemoteOrder[]> => {
		const query = encodeURIComponent(keyword);
		const response = await fetch(`/api/orders?keyword=${query}`);
		if (!response.ok) {
			throw new Error(`Request failed: ${response.status}`);
		}
		return response.json() as Promise<RemoteOrder[]>;
	};

	static saveOrder = async (order: RemoteOrder): Promise<RemoteOrder> => {
		const response = await fetch('/api/orders', {
			method: 'POST',
			headers: {'Content-Type': 'application/json'},
			body: JSON.stringify(order)
		});
		if (!response.ok) {
			throw new Error(`Request failed: ${response.status}`);
		}
		return response.json() as Promise<RemoteOrder>;
	};
}
