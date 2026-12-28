import Toaster from "./components/common/Toaster";
import AppRouter from "./routes/AppRouter";

const App = () => {
  return (
    <>
      <AppRouter />
      <Toaster />
    </>
  );
};

export default App;
