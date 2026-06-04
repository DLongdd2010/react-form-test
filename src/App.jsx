import UserForm from "./UserForm";

function App() {
  return (
    <UserForm
      onSubmit={(data) => console.log(data)}
    />
  );
}

export default App;