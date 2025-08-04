<script lang="ts">
  export let todos: { id: number; task: string }[];
</script>

<div class="container mt-4">
    <ul class="todo-list">
      {#each todos as todo}
        <li>{todo.task}</li>
      {/each}
    </ul>
</div>
