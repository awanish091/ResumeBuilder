import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Resume from "./components/Resume";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Resume />
    </div>
  );
}

export default App;
