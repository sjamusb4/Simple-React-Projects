import Card from "./Card";

function App() {
  return (
    <>
      <div className="flex gap-5 bg-blue-200 p-5">
        <Card
          username="Sourabh"
          address="On Earth"
          data={{
            empName: "ABC",
            dept: "Engg",
          }}
        />
      </div>
    </>
  );
}

export default App;
