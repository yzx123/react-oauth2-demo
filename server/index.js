import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
const PORT = 3001;

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());

const GITHUB_CONFIG = {
  clientId: "Ov23liGpFxOelSw24Lvm",
  clientSecret: "5674539740a389e008b71989096b5440c6f37b2c",
  tokenUrl: "https://github.com/login/oauth/access_token",
};

app.post("/api/github/token", async (req, res) => {
  try {
    const { code, redirectUri } = req.body;
    if (!code) {
      return res.status(400).json({ error: "missing code" });
    }

    const response = await axios.post(
      GITHUB_CONFIG.tokenUrl,
      {
        client_id: GITHUB_CONFIG.clientId,
        client_secret: GITHUB_CONFIG.clientSecret,
        code,
        redirect_uri: redirectUri,
      },
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error("Get token failed: ", error);
    res.status(500).json({ error: "Get token failed", detail: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server run at: http://localhost:${PORT}`);
});
