"use client";

import * as React from "react";
import { styled, Theme, CSSObject } from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import MenuIcon from "@mui/icons-material/Menu";

import HomeIcon from "@mui/icons-material/Home";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LoginIcon from "@mui/icons-material/Login";
import InfoIcon from "@mui/icons-material/Info";
import CallIcon from "@mui/icons-material/Call";

import Avatar from "@mui/material/Avatar";
import Link from "next/link";

const drawerWidth = 240;
const textColor = "#6b5fa7"; // updated text color
const hoverLavender = "#6f63a6"; // dark lavender

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
});

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== "open" })(
  ({ theme, open }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: "nowrap",
    boxSizing: "border-box",
    ...(open && { ...openedMixin(theme), "& .MuiDrawer-paper": openedMixin(theme) }),
    ...(!open && { ...closedMixin(theme), "& .MuiDrawer-paper": closedMixin(theme) }),
  })
);

const AppBar = styled(MuiAppBar)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  background: "#d8c9ef",
  color: textColor,
}));

export default function SideNavbar({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(true);

  const menuItems = [
    { text: "Home", icon: <HomeIcon />, href: "/" },
    { text: "Products", icon: <ShoppingBagIcon />, href: "/products" },
    { text: "Cart", icon: <ShoppingCartIcon />, href: "/cart" },
    { text: "Login", icon: <LoginIcon />, href: "/login" },
    { text: "About Us", icon: <InfoIcon />, href: "/about" },
    { text: "Contact", icon: <CallIcon />, href: "/contact" },
  ];

  return (
    <>
      <CssBaseline />

      {/* AppBar */}
      <AppBar position="fixed">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton onClick={() => setOpen(!open)}>
              <MenuIcon sx={{ color: textColor }} />
            </IconButton>

            <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
              LAVORA
            </Typography>
          </Box>

          {/* PROFILE AVATAR */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            <Avatar
              src="/Images/MY-IMG.jpeg"
              sx={{
                width: 50,
                height: 50,
                borderRadius: "50%",
                border: `3px solid ${textColor}`,
                transition: "0.3s ease",
                "&:hover": {
                  transform: "scale(1.1)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                },
              }}
            />
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ display: "flex" }}>
        {/* Drawer */}
        <Drawer variant="permanent" open={open}>
          <Toolbar />
          <Divider />
          <List>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding sx={{ display: "block" }}>
                <Link href={item.href} style={{ textDecoration: "none", color: "inherit" }}>
                  <ListItemButton
                    sx={{
                      minHeight: 48,
                      justifyContent: open ? "initial" : "center",
                      px: 2.5,
                      "&:hover": {
                        backgroundColor: "#ede7f6",
                        "& .MuiListItemIcon-root, & .MuiListItemText-primary": {
                          color: hoverLavender,
                        },
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: open ? 3 : "auto",
                        justifyContent: "center",
                        color: textColor,
                      }}
                    >
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText
                      primary={item.text}
                      sx={{ opacity: open ? 1 : 0, color: textColor, fontWeight: 500 }}
                    />
                  </ListItemButton>
                </Link>
              </ListItem>
            ))}
          </List>
        </Drawer>

        {/* Main content */}
        <Box component="main" sx={{ flexGrow: 1, p: 3, mt: "64px" }}>
          {children}
        </Box>
      </Box>
    </>
  );
}
