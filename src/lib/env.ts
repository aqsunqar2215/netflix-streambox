const requiredEnvVars = ["SUPABASE_URL", "SUPABASE_ANON_KEY", "SESSION_SECRET"] as const;
type RequiredEnv = (typeof requiredEnvVars)[number];

function getEnv(name: RequiredEnv): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

for (const name of requiredEnvVars) {
  getEnv(name);
}

export const env = {
  SUPABASE_URL: getEnv("SUPABASE_URL"),
  SUPABASE_ANON_KEY: getEnv("SUPABASE_ANON_KEY"),
  SESSION_SECRET: getEnv("SESSION_SECRET"),
};
