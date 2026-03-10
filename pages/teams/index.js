import Link from "next/link";
import Layout from "@/components/Layout";
import { Grid, Paper, Typography, Box, Avatar, AvatarGroup, Chip } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";

export default function TeamsPage({ mode, setMode, teams }) {
  const totalMembers = teams.reduce((acc, t) => acc + t.members.length, 0);

  return (
    <Layout mode={mode} setMode={setMode}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight={800} color="text.primary">
          Teams
        </Typography>
        <Typography color="text.secondary" fontSize={14} mt={0.5}>
          {teams.length} teams · {totalMembers} total members
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {teams.map((team) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={team.id}>
            <Paper
              component={Link}
              href={`/teams/${team.id}`}
              sx={{
                p: 3,
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "none",
                display: "block",
                textDecoration: "none",
                cursor: "pointer",
                transition: "all 0.2s ease",
                "&:hover": {
                  borderColor: "primary.main",
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 24px rgba(108,92,231,0.12)",
                },
              }}
            >
              {/* Team icon */}
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: team.color,
                  display: "grid",
                  placeItems: "center",
                  mb: 2,
                }}
              >
                <GroupsRoundedIcon sx={{ color: "#fff", fontSize: 24 }} />
              </Box>

              <Typography fontWeight={700} fontSize={16} color="text.primary" mb={0.5}>
                {team.name}
              </Typography>

              <Typography fontSize={13} color="text.secondary" mb={2} sx={{ lineHeight: 1.5 }}>
                {team.description}
              </Typography>

              {/* Member avatars */}
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <AvatarGroup
                  max={4}
                  sx={{
                    "& .MuiAvatar-root": {
                      width: 28,
                      height: 28,
                      fontSize: 12,
                      border: "2px solid white",
                    },
                  }}
                >
                  {team.members.map((m) => (
                    <Avatar key={m.id} sx={{ bgcolor: team.color, fontSize: 12 }}>
                      {m.avatar}
                    </Avatar>
                  ))}
                </AvatarGroup>

                <Chip
                  label={`${team.members.length} members`}
                  size="small"
                  sx={{
                    bgcolor: `${team.color}22`,
                    color: team.color,
                    fontWeight: 600,
                    fontSize: 11,
                    border: "none",
                  }}
                />
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", mt: 2, color: "primary.main" }}>
                <Typography fontSize={13} fontWeight={600} color="primary.main">
                  View team
                </Typography>
                <ArrowForwardRoundedIcon sx={{ fontSize: 16, ml: 0.5 }} />
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Layout>
  );
}

// Task 5: Use getStaticProps to fetch the teams data
export async function getStaticProps() {
  // Import teams data directly (same data as the API)
  const teams = [
    {
      id: "developers",
      name: "Developers",
      color: "#45D6E5",
      icon: "D",
      description: "Building and maintaining our core product infrastructure.",
      members: [
        { id: 1, name: "Alice Johnson", role: "Lead Engineer", avatar: "A", joined: "Jan 2020" },
        { id: 2, name: "Bob Smith", role: "Backend Developer", avatar: "B", joined: "Mar 2020" },
        { id: 3, name: "Charlie Kim", role: "Frontend Developer", avatar: "C", joined: "Jun 2021" },
        { id: 4, name: "Diana Prince", role: "DevOps Engineer", avatar: "D", joined: "Sep 2021" },
        { id: 5, name: "Ellie Moore", role: "Junior Developer", avatar: "E", joined: "Apr 2021" },
      ],
    },
    {
      id: "design",
      name: "Design",
      color: "#6C63FF",
      icon: "D",
      description: "Crafting beautiful and intuitive user experiences.",
      members: [
        { id: 1, name: "Fiona Clarke", role: "Lead Designer", avatar: "F", joined: "Feb 2020" },
        { id: 2, name: "George Park", role: "UI Designer", avatar: "G", joined: "Aug 2020" },
        { id: 3, name: "Hannah Lee", role: "UX Researcher", avatar: "H", joined: "Nov 2021" },
        { id: 4, name: "Jack Wilson", role: "Motion Designer", avatar: "J", joined: "Jan 2022" },
      ],
    },
    {
      id: "hr",
      name: "HR",
      color: "#FF7A59",
      icon: "H",
      description: "Supporting our people and growing our culture.",
      members: [
        { id: 1, name: "Jenny Adams", role: "HR Manager", avatar: "J", joined: "Mar 2019" },
        { id: 2, name: "Kevin Turner", role: "Recruiter", avatar: "K", joined: "Jul 2020" },
        { id: 3, name: "Laura Martin", role: "People Operations", avatar: "L", joined: "Oct 2021" },
      ],
    },
    {
      id: "marketing",
      name: "Marketing",
      color: "#F4B56A",
      icon: "M",
      description: "Growing brand awareness and driving customer acquisition.",
      members: [
        { id: 1, name: "Mike Davis", role: "Marketing Lead", avatar: "M", joined: "May 2020" },
        { id: 2, name: "Nina Patel", role: "Content Strategist", avatar: "N", joined: "Jan 2021" },
        { id: 3, name: "Oscar Hill", role: "SEO Specialist", avatar: "O", joined: "Apr 2021" },
        {
          id: 4,
          name: "Paula Zhang",
          role: "Social Media Manager",
          avatar: "P",
          joined: "Aug 2021",
        },
        { id: 5, name: "Quinn Foster", role: "Graphic Designer", avatar: "Q", joined: "Dec 2021" },
        { id: 6, name: "Robert Chen", role: "Campaign Manager", avatar: "R", joined: "Feb 2022" },
      ],
    },
  ];

  return {
    props: {
      teams,
    },
  };
}
