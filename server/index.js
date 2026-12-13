import "dotenv/config";
import express from "express";
import authRoutes from "./routes/auth.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (req, res) => res.status(200).json({ status: "OK" }));
app.use("/api/auth", authRoutes);

app.listen(PORT, (err) => {
    if (err) {
        console.error("Failed to start:", err);
        process.exit(1);
    }
    console.log(`Server is running on port ${PORT}`);
});