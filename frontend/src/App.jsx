import {
  AppBar,
  Box,
  Container,
  CssBaseline,
  Stack,
  ThemeProvider,
  Toolbar,
  Typography,
  createTheme,
} from "@mui/material";
import CollectionsIcon from "@mui/icons-material/Collections";
import { useState } from "react";
import "./App.css";
import ShowALLImages from "./components/ShowALLImages";
import UploadForm from "./components/UploadForm";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#2563eb",
      dark: "#1d4ed8",
    },
    secondary: {
      main: "#f97316",
    },
    background: {
      default: "#f6f8fb",
      paper: "#ffffff",
    },
    text: {
      primary: "#172033",
      secondary: "#627084",
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Roboto, Arial, sans-serif',
    h1: {
      fontWeight: 800,
      letterSpacing: 0,
    },
    h4: {
      fontWeight: 800,
      letterSpacing: 0,
    },
    h6: {
      fontWeight: 700,
      letterSpacing: 0,
    },
    button: {
      fontWeight: 700,
      textTransform: "none",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: "none",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
  },
});

function App() {
  const [galleryVersion, setGalleryVersion] = useState(0);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className="appShell">
        <AppBar
          position="sticky"
          color="inherit"
          elevation={0}
          sx={{
            borderBottom: "1px solid rgba(99, 115, 129, 0.16)",
            backdropFilter: "blur(14px)",
            backgroundColor: "rgba(255,255,255,0.78)",
          }}
        >
          <Toolbar sx={{ maxWidth: 1180, width: "100%", mx: "auto" }}>
            <Stack direction="row" spacing={1.25} alignItems="center">
              <Box className="brandMark">
                <CollectionsIcon fontSize="small" />
              </Box>
              <Typography variant="h6">Image Studio</Typography>
            </Stack>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
          <Stack spacing={4}>
            <Box className="heroPanel">
              <Stack spacing={1.5} sx={{ maxWidth: 720 }}>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: 34, sm: 46, md: 58 },
                    lineHeight: 1.02,
                  }}
                >
                  Upload, preview, and browse your images beautifully.
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontSize: { xs: 16, md: 18 }, maxWidth: 640 }}
                >
                  A cleaner Material UI workspace for managing multiple image
                  uploads with instant previews and a polished gallery.
                </Typography>
              </Stack>
            </Box>

            <UploadForm onUploaded={() => setGalleryVersion((value) => value + 1)} />
            <ShowALLImages refreshKey={galleryVersion} />
          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
