export default function Project(name) {
  return {
    id: crypto.randomUUID(),
    name,
    todos: [],
  };
}
