import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";

const App = () => (
  <>
    <Outlet />
    <Toaster position="bottom-right" />
  </>
);

export default App;
