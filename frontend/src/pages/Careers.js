import React from "react";
import {
  Box,
  Container,
  Typography,
  List,
  ListItem,
  ListItemText,
  Button,
} from "@mui/material";
import { useTranslation } from "react-i18next";

const Careers = () => {
  const { t } = useTranslation();

  const jobs = [
    {
      title: "Frontend Developer",
      description: "Join our team to build intuitive no-code interfaces.",
      location: "Remote",
    },
    {
      title: "Backend Engineer",
      description: "Develop scalable APIs for our automation platform.",
      location: "Addis Ababa, Ethiopia",
    },
    {
      title: "Customer Success Manager",
      description: "Support our users in maximizing platform value.",
      location: "Remote",
    },
  ];

  return (
    <Box sx={{ py: 8, backgroundColor: "background.default" }}>
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{
            textAlign: "center",
            fontWeight: 800,
            background: "linear-gradient(45deg, #07813b 0%, #34a56d 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Careers at Gammachuu Qabeenya
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textAlign: "center", mb: 6, maxWidth: "700px", mx: "auto" }}
        >
          Join our team to build the future of no-code automation.
        </Typography>
        <List>
          {jobs.map((job, index) => (
            <ListItem
              key={index}
              sx={{ borderBottom: "1px solid #eee", py: 2 }}
            >
              <ListItemText
                primary={job.title}
                secondary={
                  <>
                    <Typography variant="body2" color="text.secondary">
                      {job.location}
                    </Typography>
                    <Typography variant="body1">{job.description}</Typography>
                  </>
                }
              />
              <Button variant="contained" color="primary">
                Apply Now
              </Button>
            </ListItem>
          ))}
        </List>
      </Container>
    </Box>
  );
};

export default Careers;
