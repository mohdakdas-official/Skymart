import { Toaster } from "react-hot-toast";
import AppRouter from "./routes/AppRouter";
import SmoothScroll from "./components/common/SmoothScroll";

const App = () => {
  return (
    <>
      <SmoothScroll />
      <AppRouter />

      <Toaster
        position="bottom-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1a1a1a",
            color: "#f7f7f7",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "14px",
            fontFamily: "Manrope, sans-serif",
            fontSize: "13px",
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: "#059669",
              secondary: "#ffffff",
            },
          },
          error: {
            duration: 4000,
          },
        }}
      />
    </>
  );
};

export default App;
