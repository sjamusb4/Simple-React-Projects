import { Provider } from "react-redux";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";
import { store } from "./app/store";

function App() {
  return (
    <Provider store={store}>
      <div className="flex flex-col h-screen bg-gray-600 items-center justify-center">
        <h1 className="font-bold text-4xl">Learn about redux toolkit</h1>
        <div className=" text-center flex flex-col border-2 p-5 m-5 w-125 max-h-125 bg-amber-400 rounded-lg shadow-lg">
          <AddTodo />
          <div className="overflow-y-auto flex-1 mt-2">
            <Todos />
          </div>
        </div>
      </div>
    </Provider>
  );
}

export default App;
