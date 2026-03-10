// pages/404.js
import Link from "next/link";
import Layout from "@/components/Layout";
import { Box, Typography, Button } from "@mui/material";
import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";

export default function NotFound({ mode, setMode }) {
  return (
    <Layout mode={mode} setMode={setMode}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "60vh",
          textAlign: "center",
          gap: 2,
        }}
      >
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: 4,
            bgcolor: "primary.main",
            display: "grid",
            placeItems: "center",
            mb: 1,
            opacity: 0.15,
          }}
        >
          <SearchOffRoundedIcon sx={{ fontSize: 40, color: "primary.main" }} />
        </Box>

        <Typography
          variant="h2"
          fontWeight={900}
          color="text.primary"
          sx={{ fontSize: { xs: 60, md: 96 }, lineHeight: 1, opacity: 0.08 }}
        >
          404
        </Typography>

        <Box sx={{ mt: -4 }}>
          <Typography variant="h5" fontWeight={800} color="text.primary" mb={1}>
            Page Not Found
          </Typography>
          <Typography color="text.secondary" fontSize={15} mb={3} maxWidth={400}>
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </Typography>

          <Button
            component={Link}
            href="/"
            variant="contained"
            disableElevation
            sx={{ borderRadius: 2, px: 3, py: 1.2, fontWeight: 700, textTransform: "none" }}
          >
            Back to Dashboard
          </Button>
        </Box>
      </Box>
    </Layout>
  );
}
