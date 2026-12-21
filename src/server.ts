import express, { NextFunction, Request, Response } from "express";

const apiValue = process.env.API_VALUE;
if (!apiValue) {
  console.error("FATAL: API_VALUE environment variable is required.");
  process.exit(1);
}

const port = Number(process.env.PORT) || 3000;
const app = express();

app.use((req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`);
  });
  next();
});

app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

app.get("/value", (_req: Request, res: Response) => {
  res.status(200).json({ success: true, value: apiValue });
});

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ success: true });
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ success: false, error: "Not found" });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ success: false, error: "Internal server error" });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Listening on 0.0.0.0:${port}`);
});
