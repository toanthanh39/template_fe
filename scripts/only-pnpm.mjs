const userAgent = process.env.npm_config_user_agent ?? "";

if (!userAgent.startsWith("pnpm/")) {
  console.error("This template uses pnpm. Install dependencies with: pnpm install");
  process.exit(1);
}
