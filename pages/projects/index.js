// pages/projects.js
import Layout from "@/components/Layout";
import { projects } from "@/data/projects";
import { Box, Typography, Paper, Grid, Chip, LinearProgress, Avatar } from "@mui/material";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";

const statusColors = {
  "In Progress": { bg: "#6C5CE722", color: "#6C5CE7" },
  Completed: { bg: "#22c55e22", color: "#16a34a" },
  Planning: { bg: "#F4B56A22", color: "#d97706" },
};

const teamColors = {
  Developers: "#45D6E5",
  Design: "#6C63FF",
  HR: "#FF7A59",
  Marketing: "#F4B56A",
};

export default function ProjectsPage({ mode, setMode }) {
  const completed = projects.filter((p) => p.status === "Completed").length;

  return (
    <Layout mode={mode} setMode={setMode}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight={800} color="text.primary">
          Projects
        </Typography>
        <Typography color="text.secondary" fontSize={14} mt={0.5}>
          {projects.length} projects · {completed} completed
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {projects.map((project) => {
          const sc = statusColors[project.status] || statusColors["Planning"];
          const tc = teamColors[project.team] || "#6C5CE7";

          return (
            <Grid item xs={12} sm={6} md={4} key={project.id}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow: "none",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.2s",
                  "&:hover": {
                    borderColor: tc,
                    transform: "translateY(-2px)",
                    boxShadow: `0 8px 24px ${tc}20`,
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    mb: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: `${tc}22`,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <WorkOutlineRoundedIcon sx={{ color: tc, fontSize: 20 }} />
                  </Box>
                  <Chip
                    label={project.status}
                    size="small"
                    sx={{
                      bgcolor: sc.bg,
                      color: sc.color,
                      fontWeight: 600,
                      fontSize: 11,
                      border: "none",
                    }}
                  />
                </Box>

                <Typography fontWeight={700} fontSize={15} color="text.primary" mb={0.5}>
                  {project.name}
                </Typography>

                <Chip
                  label={project.team}
                  size="small"
                  sx={{
                    bgcolor: `${tc}18`,
                    color: tc,
                    fontWeight: 600,
                    fontSize: 11,
                    border: "none",
                    alignSelf: "flex-start",
                    mb: 2,
                  }}
                />

                {/* Progress */}
                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.8 }}>
                    <Typography fontSize={12} color="text.secondary">
                      Progress
                    </Typography>
                    <Typography fontSize={12} fontWeight={700} color="text.primary">
                      {project.progress}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={project.progress}
                    sx={{
                      height: 6,
                      borderRadius: 3,
                      bgcolor: `${tc}22`,
                      "& .MuiLinearProgress-bar": { bgcolor: tc, borderRadius: 3 },
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mt: "auto",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                    <Avatar sx={{ width: 24, height: 24, bgcolor: tc, fontSize: 11 }}>
                      {project.lead[0]}
                    </Avatar>
                    <Typography fontSize={12} color="text.secondary">
                      {project.lead}
                    </Typography>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <CalendarMonthRoundedIcon sx={{ fontSize: 13, color: "text.secondary" }} />
                    <Typography fontSize={11} color="text.secondary">
                      {project.deadline}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Layout>
  );
}
