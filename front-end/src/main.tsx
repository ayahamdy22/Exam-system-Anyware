import { Provider } from "react-redux";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import reduxStore from "./store/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
createRoot(document.getElementById("root")!).render(
  <Provider store={reduxStore}>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </Provider>
);
