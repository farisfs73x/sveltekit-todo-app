// In-memory array to hold todos
let todos: { id: number; task: string }[] = [];

/** @type {import('./$types').Actions} */
export const actions = {
	add: async ({ request }) => {
		const formData = await request.formData();
		const task = formData.get('task') as string;

		if (task?.trim()) {
			todos.push({ id: Date.now(), task: task.trim() });
		}

		return { success: true };
	}
};

/** @type {import('./$types').PageServerLoad} */
export const load = () => {
	return {
		todos
	};
};
