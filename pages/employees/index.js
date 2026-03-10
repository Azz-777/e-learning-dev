// pages/employees.js
import Layout from "@/components/Layout";
import { employees } from "@/data/employees";
import {
  Box,
  Typography,
  Paper,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";

const teamColors = {
  Developers: "#45D6E5",
  Design: "#6C63FF",
  HR: "#FF7A59",
  Marketing: "#F4B56A",
};

export default function EmployeesPage({ mode, setMode }) {
  const active = employees.filter((e) => e.status === "Active").length;

  return (
    <Layout mode={mode} setMode={setMode}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight={800} color="text.primary">
          Employees
        </Typography>
        <Typography color="text.secondary" fontSize={14} mt={0.5}>
          {employees.length} total · {active} active · {employees.length - active} inactive
        </Typography>
      </Box>

      <Paper
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "background.default" }}>
                {["Employee", "Role", "Team", "Joined", "Status"].map((h) => (
                  <TableCell
                    key={h}
                    sx={{
                      fontWeight: 700,
                      fontSize: 13,
                      color: "text.secondary",
                      borderBottom: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {employees.map((emp) => (
                <TableRow
                  key={emp.id}
                  sx={{
                    "&:hover": { bgcolor: "background.default" },
                    "&:last-child td": { borderBottom: 0 },
                  }}
                >
                  <TableCell sx={{ borderColor: "divider" }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      <Avatar
                        sx={{
                          width: 36,
                          height: 36,
                          bgcolor: teamColors[emp.team] || "primary.main",
                          fontSize: 14,
                        }}
                      >
                        {emp.avatar}
                      </Avatar>
                      <Box>
                        <Typography fontSize={14} fontWeight={600} color="text.primary">
                          {emp.name}
                        </Typography>
                        <Typography fontSize={12} color="text.secondary">
                          {emp.email}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ fontSize: 13, color: "text.secondary", borderColor: "divider" }}>
                    {emp.role}
                  </TableCell>
                  <TableCell sx={{ borderColor: "divider" }}>
                    <Chip
                      label={emp.team}
                      size="small"
                      sx={{
                        bgcolor: `${teamColors[emp.team]}22`,
                        color: teamColors[emp.team],
                        fontWeight: 600,
                        fontSize: 11,
                        border: "none",
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ fontSize: 13, color: "text.secondary", borderColor: "divider" }}>
                    {emp.joined}
                  </TableCell>
                  <TableCell sx={{ borderColor: "divider" }}>
                    <Chip
                      label={emp.status}
                      size="small"
                      sx={{
                        bgcolor: emp.status === "Active" ? "#22c55e22" : "#ef444422",
                        color: emp.status === "Active" ? "#16a34a" : "#dc2626",
                        fontWeight: 600,
                        fontSize: 11,
                        border: "none",
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Layout>
  );
}
