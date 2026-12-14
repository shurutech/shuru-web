import "server-only";

function getEnv(name: string, required = true): string {
  const value = process.env[name];
  if (!value && required) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value as string;
}

export const CMS_BASE_URL = getEnv("CMS_BASE_URL");
export const CMS_TOKEN = getEnv("CMS_TOKEN");
