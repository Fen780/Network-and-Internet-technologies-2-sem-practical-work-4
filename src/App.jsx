import movies from "./data.js";
import Table from "./components/Table.jsx";
import "./App.css";

function App() {
  return (
    <div className="App">
      <h3>Каталог фильмов</h3>
      <Table data={movies} amountRows="10" numPage="1" showPagination={true} />
    </div>
  );
}

export default App;
