import { useEffect, useState } from "react";

function App() {
  const [isVisible, setIsVisible] = useState(true);
  const [count, setCount] = useState(0);

  // useEffect(() => {
  //   console.log("Inside UseEffect");
  //   const id = setInterval(() => {
  //     console.log("Inside setInterval ");

  //     setCount((c) => c + 1);
  //   }, 1000);

  //   console.log(id);

  //   return () => {
  //     clearTimeout(id);
  //   };
  // }, []);

  return (
    <div>
      <h1>Hello</h1>
      {/* <h2>{count}</h2>
      <button
        onClick={() => {
          setIsVisible(!isVisible);
        }}
      >
        Toggle
      </button>

      {isVisible && (
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Saepe,
          consequuntur.
        </p>
      )}

      <div style={{ display: "flex", gap: "20px" }}>
        <Card>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corrupti.
          </p>
        </Card>
        <Card>
          <h2>Lorem, ipsum dolor</h2>
        </Card>

        <Card>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <input type="email" name="email" id="email" />
            <input type="password" name="" id="" />
            <button>submit</button>
          </div>
        </Card>
      </div> */}
      {[
        <Todo key={4} title={"eat food"} done={true} />,
        <Todo key={1} title={"go to gym"} done={true} />,
        <Todo key={2} title={"go to school"} done={false} />,
        <Todo key={3} title={"go to office"} done={true} />,
      ]}
    </div>
  );
}

const Card = ({ children }) => {
  return (
    <div
      style={{
        backgroundColor: "rgb(180 154 154)",
        width: "300px",
        height: "300px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "0px 20px",
      }}
    >
      {children}
    </div>
  );
};

function Todo({ title, done }) {
  return (
    <div>
      {title} - {done ? "Done!" : "Not Done!"}
    </div>
  );
}

export default App;
