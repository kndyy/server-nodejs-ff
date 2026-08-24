import { Flagsmith } from "flagsmith-nodejs";
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3000;

// Inicializar cliente de Flagsmith
const flagsmith = new Flagsmith({
  environmentKey: process.env.FLAGSMITH_API_KEY,
});

app.get("/", async (req, res) => {
  try {
    const flags = await flagsmith.getEnvironmentFlags();
    const showFeature = flags.isFeatureEnabled("lab2_feature");
    if (showFeature) {
      console.log("feature true - lab2_feature ON");
      res.send("🎉 Feature flag is ON - New menu active! (lab2_feature)");
    } else {
      console.log("feature false - lab2_feature OFF");
      res.send("Feature flag is OFF - Original menu (lab2_feature)");
    }
  } catch (err) {
    console.error("Error evaluando flag:", err);
    res.send("Feature flag is OFF - Original menu (fallback)");
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log(`Flagsmith SDK inicializado con API Key: ${process.env.FLAGSMITH_API_KEY ? "OK" : "MISSING"}`);
});
