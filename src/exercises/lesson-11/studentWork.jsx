export default function StudentWork({ name }) {
  return (
    <div>
      <h1>Hello, {name || 'World'}, Lesson 11!</h1>
      <h2>
        Deployed application{' '}
        <a href="https://todo-list-xi-two-36.vercel.app/" target="_blank">
          TodoList
        </a>
      </h2>
    </div>
  );
}
