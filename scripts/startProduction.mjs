import { spawn, spawnSync } from "node:child_process";

const port = process.env.PORT || "3000";
const hasDatabaseUrl = Boolean(process.env.DATABASE_URL?.trim());

console.log(
  `[TENEBRAE] Starting production server on 0.0.0.0:${port} (DATABASE_URL=${hasDatabaseUrl ? "configured" : "missing"})`,
);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function runCommand(command, args) {
  return spawnSync(command, args, {
    stdio: "inherit",
    shell: process.platform === "win32",
    env: process.env,
  });
}

async function syncDatabase() {
  if (!hasDatabaseUrl) {
    console.warn(
      "[TENEBRAE] DATABASE_URL is not set — skipping Prisma push & seed and starting with curated fallback.",
    );
    return;
  }

  const maxAttempts = 4;
  let pushed = false;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    console.log(
      `[TENEBRAE] Running Prisma schema sync (attempt ${attempt}/${maxAttempts})...`,
    );
    const result = runCommand("npx", [
      "--no-install",
      "prisma",
      "db",
      "push",
      "--skip-generate",
    ]);

    if (result.status === 0) {
      pushed = true;
      break;
    }

    if (attempt < maxAttempts) {
      console.warn(
        `[TENEBRAE] Database not ready yet — retrying in 3 seconds...`,
      );
      await sleep(3000);
    }
  }

  if (!pushed) {
    console.error(
      "[TENEBRAE] Could not push Prisma schema after retries. Starting Next.js in curated fallback mode so healthcheck remains reachable.",
    );
    return;
  }

  console.log("[TENEBRAE] Seeding PostgreSQL archive...");
  const seedResult = runCommand("npx", ["--no-install", "tsx", "prisma/seed.ts"]);
  if (seedResult.status !== 0) {
    console.error(
      "[TENEBRAE] Prisma seed exited with a non-zero status. Continuing server startup.",
    );
  }
}

async function boot() {
  await syncDatabase();

  console.log(`[TENEBRAE] Launching Next.js on http://0.0.0.0:${port}`);
  const server = spawn(
    "npx",
    ["--no-install", "next", "start", "-H", "0.0.0.0", "-p", port],
    {
    stdio: "inherit",
    shell: process.platform === "win32",
    env: process.env,
  });

  const forwardSignal = (signal) => {
    if (!server.killed) {
      server.kill(signal);
    }
  };

  process.on("SIGTERM", () => forwardSignal("SIGTERM"));
  process.on("SIGINT", () => forwardSignal("SIGINT"));

  server.on("exit", (code) => {
    process.exit(code ?? 0);
  });
}

boot().catch((error) => {
  console.error("[TENEBRAE] Fatal boot error:", error);
  process.exit(1);
});
