import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
} from "@mui/material";
import { styled } from "@mui/system";
import { MdEmail, MdPhone } from "react-icons/md";
import { Link as RouterLink } from "react-router-dom";

/* ────────── Styled components ────────── */
const StyledFooter = styled(Box)({
  backgroundColor: "#1a237e",
  color: "#fff",
  padding: "48px 0 24px",
  width: "100%",
});

const FooterLink = styled(Link)({
  color: "#fff",
  textDecoration: "none",
  fontSize: "18px",
  marginBottom: "12px",
  "&:hover": {
    color: "#90caf9",
    textDecoration: "none",
  },
});

const ContactItem = styled(Box)({
  display: "flex",
  alignItems: "center",
  marginBottom: "12px",
  fontSize: "18px",
  "& svg": { marginRight: "8px", fontSize: "22px" },
});

const CopyrightText = styled(Typography)({
  color: "#b3e5fc",
  textAlign: "center",
  marginTop: "32px",
  borderTop: "1px solid rgba(255, 255, 255, 0.1)",
  paddingTop: "24px",
  fontSize: "16px",
});

/* ────────── Component ────────── */
const DashboardFooter = () => {
  /* delay scroll until route is rendered */
  const handleScrollTop = () => {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 0);
  };

  return (
    <StyledFooter component="footer">
      <Container maxWidth="lg">
        <Grid container spacing={16}>
          {/* ----- Brand column ----- */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="h5"
              fontWeight="bold"
              gutterBottom
              sx={{ fontSize: "28px" }}
            >
              STOP N REST
            </Typography>
            <Typography sx={{ fontSize: "18px", mt: 1 }}>
              Your go-to platform for convenient and affordable stays.
            </Typography>
          </Grid>

          {/* ----- Quick links ----- */}
          <Grid item xs={12} md={4}>
            <Box display="flex" flexDirection="column">
              <Typography
                variant="h6"
                fontWeight="bold"
                gutterBottom
                sx={{ fontSize: "22px" }}
              >
                Quick Links
              </Typography>

              <FooterLink
                component={RouterLink}
                to="/ownerdashboard"
                onClick={handleScrollTop}
              >
                Home
              </FooterLink>
              <FooterLink
                component={RouterLink}
                to="/ownersupport"
                onClick={handleScrollTop}
              >
                Support
              </FooterLink>
              <FooterLink
                component={RouterLink}
                to="/ownerpolicies"
                onClick={handleScrollTop}
              >
                Policies
              </FooterLink>
            </Box>
          </Grid>

          {/* ----- Contact column ----- */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ fontSize: "22px" }}
            >
              Contact Us
            </Typography>

            <ContactItem>
              <IconButton size="small" sx={{ color: "#fff", p: 0 }}>
                <MdEmail />
              </IconButton>
              <Typography sx={{ fontSize: "18px" }}>
                support@stopnrest.com
              </Typography>
            </ContactItem>

            <ContactItem>
              <IconButton size="small" sx={{ color: "#fff", p: 0 }}>
                <MdPhone />
              </IconButton>
              <Typography sx={{ fontSize: "18px" }}>
                +1&nbsp;(555)&nbsp;123‑4567
              </Typography>
            </ContactItem>
          </Grid>
        </Grid>

        {/* ----- Bottom copyright bar ----- */}
        <CopyrightText>
          © 2025 Stop N Rest. All Rights Reserved.
        </CopyrightText>
      </Container>
    </StyledFooter>
  );
};

export default DashboardFooter;
