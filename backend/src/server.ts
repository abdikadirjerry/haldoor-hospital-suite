import cors from "cors";
import express from "express";
import { connectHospitalDb } from "./config/database.js";
import { authRouter } from "./routes/authRoutes.js";
import { publicRouter } from "./routes/publicRoutes.js";
import { appointmentRouter } from "./routes/appointmentRoutes.js";
import { adminRouter } from "./routes/adminRoutes.js";

const PORT = Number(process.env.PORT || 4185);
const HOST = process.env.HOST || "127.0.0.1";

async function bootstrap() {
  const mode = await connectHospitalDb();
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.use("/api/hospital/auth", authRouter);
  app.use("/api/hospital/public", publicRouter);
  app.use("/api/hospital/appointments", appointmentRouter);
  app.use("/api/hospital/admin", adminRouter);

  app.listen(PORT, HOST, () => {
    console.log(`[Haldoor Hospital API] http://${HOST}:${PORT} (${mode})`);
  });
}

bootstrap();
