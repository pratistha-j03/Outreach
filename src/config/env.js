import dotenv from 'dotenv';
dotenv.config();

const requiredKeys = ['OCEAN_IO_API_KEY', 'PROSPEO_API_KEY', 'BREVO_API_KEY'];

export const config = {
  mockMode: process.env.MOCK_MODE === 'true',
  oceanApiKey: process.env.OCEAN_IO_API_KEY,
  prospeoApiKey: process.env.PROSPEO_API_KEY,
  brevoApiKey: process.env.BREVO_API_KEY,
};

if (!config.mockMode) {
  for (const key of requiredKeys) {
    if (!process.env[key] || process.env[key].includes('your_real_or_fake')) {
      console.error(`\x1b[31m[ERROR] Missing required environment variable: ${key}\x1b[0m`);
      process.exit(1);
    }
  }
}