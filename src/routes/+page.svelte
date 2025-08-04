<script lang="ts">
  import TodoForm from '$lib/components/TodoForm.svelte';
  import TodoList from '$lib/components/TodoList.svelte';

  export let data: {
    todos: { id: number; task: string }[];
  };
</script>

<div class="container mt-4">
    <h1 class="mb-5">📝 My To-Do List</h1>
    
    <TodoForm />
    <TodoList todos={data.todos} />
</div>
