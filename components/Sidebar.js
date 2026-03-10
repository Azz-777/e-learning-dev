// components/Sidebar.js
import Link from "next/link";
import { useRouter } from "next/router";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Tooltip,
} from "@mui/material";
import { alpha } from "@mui/material/styles";

import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import HandshakeRoundedIcon from "@mui/icons-material/HandshakeRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";

const menu = [
  { label: "Dashboard", icon: <GridViewRoundedIcon fontSize="small" />, href: "/" },
  { label: "Teams", icon: <GroupsRoundedIcon fontSize="small" />, href: "/teams" },
  { label: "Employees", icon: <PersonOutlineRoundedIcon fontSize="small" />, href: "/employees" },
  { label: "Projects", icon: <WorkOutlineRoundedIcon fontSize="small" />, href: "/projects" },
  { label: "Meetings", icon: <HandshakeRoundedIcon fontSize="small" />, href: "/meetings" },
  { label: "Tasks", icon: <TaskAltRoundedIcon fontSize="small" />, href: "/tasks" },
  { label: "Settings", icon: <SettingsRoundedIcon fontSize="small" />, href: "/settings" },
];

export default function Sidebar({ open }) {
  const router = useRouter();

  const isActive = (href) => {
    if (href === "/") return router.pathname === "/";
    return router.pathname.startsWith(href);
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open ? 240 : 72,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: open ? 240 : 72,
          transition: "width 0.2s ease",
          overflowX: "hidden",
          borderRight: "1px solid",
          borderColor: "divider",
          p: 2,
          boxSizing: "border-box",
        },
      }}
    >
      {/* Logo */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 4, px: 0.5 }}>
        <Box
          sx={{
            width: 36,
            height: 36,
            bgcolor: "primary.main",
            borderRadius: 2,
            flexShrink: 0,
            display: "grid",
            placeItems: "center",
          }}
        >
          <Typography sx={{ color: "#fff", fontWeight: 800, fontSize: 16, lineHeight: 1 }}>
            T
          </Typography>
        </Box>
        {open && (
          <Typography
            variant="h6"
            sx={{ color: "primary.main", fontWeight: 800, whiteSpace: "nowrap" }}
          >
            Teamify
          </Typography>
        )}
      </Box>

      <List sx={{ p: 0, display: "flex", flexDirection: "column", gap: 0.5 }}>
        {menu.map((item) => {
          const active = isActive(item.href);
          const btn = (
            <ListItemButton
              key={item.href}
              component={Link}
              href={item.href}
              sx={{
                borderRadius: 2,
                px: open ? 1.5 : 1,
                py: 1.1,
                justifyContent: open ? "flex-start" : "center",
                minHeight: 44,
                bgcolor: active ? alpha("#6C5CE7", 0.1) : "transparent",
                color: active ? "primary.main" : "text.secondary",
                "&:hover": {
                  bgcolor: active ? alpha("#6C5CE7", 0.14) : alpha("#6C5CE7", 0.06),
                  color: "primary.main",
                  "& .MuiListItemIcon-root": { color: "primary.main" },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 1.5 : 0,
                  justifyContent: "center",
                  color: active ? "primary.main" : "text.secondary",
                  transition: "color 0.15s",
                }}
              >
                {item.icon}
              </ListItemIcon>
              {open && (
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: 14,
                    fontWeight: active ? 700 : 500,
                    color: active ? "primary.main" : "text.secondary",
                  }}
                />
              )}
              {/* Active indicator bar */}
              {active && open && (
                <Box
                  sx={{
                    width: 3,
                    height: 20,
                    bgcolor: "primary.main",
                    borderRadius: 4,
                    ml: "auto",
                  }}
                />
              )}
            </ListItemButton>
          );

          return !open ? (
            <Tooltip key={item.href} title={item.label} placement="right">
              {btn}
            </Tooltip>
          ) : (
            <Box key={item.href}>{btn}</Box>
          );
        })}
      </List>
    </Drawer>
  );
}
