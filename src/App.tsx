import "@mantine/core/styles.css"; 
import "@mantine/notifications/styles.css";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { theme } from "./theme";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  return (
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <Notifications />
      <AppRoutes />
    </MantineProvider>
  );
}