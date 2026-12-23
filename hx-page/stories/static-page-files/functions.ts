export interface OrderQueryModel {
	filter: {keyword: string};
	loading: boolean;
	message: string;
	orders: Array<{id: string; name: string}>;
}

export class OrderFunctions {
	static search = (model: OrderQueryModel) => {
		model.loading = true;
		model.message = 'Searching...';
	};

	static reset = (model: OrderQueryModel) => {
		model.filter.keyword = '';
		model.loading = false;
		model.message = '';
	};
}
