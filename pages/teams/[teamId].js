import Link from "next/link";
import Layout from "@/components/Layout";
import { Box, Typography, Paper, Avatar, Grid, Chip, IconButton } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";

export default function TeamDetailPage({ mode, setMode, team }) {
  if (!team) {
    return (
      <Layout mode={mode} setMode={setMode}>
        <Box sx={{ textAlign: "center", py: 10 }}>
          <Typography variant="h5" fontWeight={700} color="text.primary" mb={1}>
            Team not found
          </Typography>
          <Typography color="text.secondary" mb={3}>
            The team you&apos;re looking for doesn&apos;t exist.
          </Typography>
          <Link href="/teams" style={{ color: "#6C5CE7", fontWeight: 600 }}>
            ← Back to Teams
          </Link>
        </Box>
      </Layout>
    );
  }

  const activeMembers = team.members.filter((m) => m.status === "Active").length;

  return (
    <Layout mode={mode} setMode={setMode}>
      {/* Back button */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
        <IconButton component={Link} href="/teams" size="small" sx={{ color: "text.secondary" }}>
          <ArrowBackRoundedIcon />
        </IconButton>
        <Typography color="text.secondary" fontSize={14}>
          Back to Teams
        </Typography>
      </Box>

      {/* Team Header */}
      <Paper
        sx={{
          p: 3,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          mb: 3,
          display: "flex",
          alignItems: "center",
          gap: 2.5,
        }}
      >
        <Box
          sx={{
            width: 60,
            height: 60,
            borderRadius: 3,
            bgcolor: team.color,
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
          }}
        >
          <GroupsRoundedIcon sx={{ color: "#fff", fontSize: 28 }} />
        </Box>

        <Box sx={{ flex: 1 }}>
          <Typography fontWeight={800} fontSize={22} color="text.primary">
            {team.name}
          </Typography>
          <Typography color="text.secondary" fontSize={14} mt={0.3}>
            {team.description}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          <Chip
            label={`${team.members.length} members`}
            sx={{
              bgcolor: `${team.color}22`,
              color: team.color,
              fontWeight: 700,
              fontSize: 13,
              border: "none",
              px: 1,
            }}
          />
          <Chip
            label={`${activeMembers} active`}
            sx={{
              bgcolor: "#22c55e22",
              color: "#16a34a",
              fontWeight: 700,
              fontSize: 13,
              border: "none",
              px: 1,
            }}
          />
        </Box>
      </Paper>

      {/* Members Section */}
      <Typography fontWeight={700} fontSize={16} color="text.primary" mb={2}>
        Team Members
      </Typography>

      <Grid container spacing={2}>
        {team.members.map((member) => (
          <Grid item xs={12} sm={6} md={4} key={member.id}>
            <Paper
              sx={{
                p: 2.5,
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "none",
                display: "flex",
                alignItems: "flex-start",
                gap: 2,
                transition: "all 0.2s",
                "&:hover": {
                  borderColor: team.color,
                  boxShadow: `0 4px 16px ${team.color}20`,
                },
              }}
            >
              {/* Avatar */}
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  bgcolor: team.color,
                  fontSize: 18,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {member.avatar}
              </Avatar>

              {/* Info */}
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 0.3,
                  }}
                >
                  <Typography fontWeight={700} fontSize={14} color="text.primary" noWrap>
                    {member.name}
                  </Typography>
                  <Chip
                    label={member.status}
                    size="small"
                    sx={{
                      bgcolor: member.status === "Active" ? "#22c55e22" : "#ef444422",
                      color: member.status === "Active" ? "#16a34a" : "#dc2626",
                      fontWeight: 600,
                      fontSize: 10,
                      height: 20,
                      border: "none",
                      ml: 0.5,
                    }}
                  />
                </Box>

                <Typography fontSize={12} color="text.secondary" mb={1}>
                  {member.role}
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.4 }}>
                  <EmailRoundedIcon sx={{ fontSize: 12, color: "text.disabled" }} />
                  <Typography fontSize={11} color="text.disabled" noWrap>
                    {member.email}
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <CalendarMonthRoundedIcon sx={{ fontSize: 12, color: "text.disabled" }} />
                  <Typography fontSize={11} color="text.disabled">
                    Joined {member.joined}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Layout>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.params;

  try {
    const protocol = context.req.headers["x-forwarded-proto"] || "http";
    const host = context.req.headers.host;
    const res = await fetch(`${protocol}://${host}/api/teams/${id}`);

    if (!res.ok) {
      return { props: { team: null } };
    }

    const team = await res.json();

    return {
      props: { team },
    };
  } catch (err) {
    console.error("Error fetching team:", err);
    return { props: { team: null } };
  }
}
