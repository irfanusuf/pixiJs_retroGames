import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./home/Home";
import { games } from "./gameConfig";

// TODO: Import other components...


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />



        {games.map((game) => (
          <Route key={game.path} path={game.path} element={game.component} />
        ))}


        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
