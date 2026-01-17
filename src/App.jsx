import Counter from "./components/Counter";
import Form from "./components/Form";
import "./App.css";


function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>React Counter & Form Demo</h1>

      <Counter />

      <hr />

      <Form />
    </div>
  );
}

export default App;
