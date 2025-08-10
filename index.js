const express = require("express");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 3000;

// Serve static assets from 'public' folder
app.use(express.static(path.join(__dirname, "public")));

// Serve index.html for main routes
app.get(["/", "/index", "/home"], (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Redirect routes
app.get("/linkedin", (req, res) => {
  res.redirect("https://www.linkedin.com/company/insphexsolutions");
});

app.get("/instagram", (req, res) => {
  res.redirect("https://instagram.com/insphexsolutions");
});

app.get("/threads", (req, res) => {
  res.redirect("https://www.threads.com/@insphexsolutions");
});

app.get("/x", (req, res) => {
  res.redirect("https://x.com/insphexsolution");
});

app.get("/tiktok", (req, res) => {
  res.redirect("https://www.tiktok.com/@insphexsolutions");
});

app.get("/youtube", (req, res) => {
  res.redirect("https://www.youtube.com/@insphexsolutions");
});

app.get("/facebook", (req, res) => {
  res.redirect("https://www.facebook.com/profile.php?id=61579110158494");
});

// Catch-all fallback to index.html for other routes
app.use((req, res, next) => {
  res.status(404).sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
