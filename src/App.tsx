import { BrowserRouter } from "react-router-dom";
import { Rutas } from "./routes";

export default function App() {
  return (
   <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Rutas />
    </BrowserRouter>
  );
}
