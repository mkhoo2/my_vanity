import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    name: "Telegram Daily Singapore Weather Bot",
    description:
      "A bot that provides daily weather updates for Singapore users via Telegram.",
    purpose:
      "To provide a convenient way for users to receive daily weather updates without having to check a website or app.",
    category: "API",
    features: [
      "Automated daily weather updates sent to users",
      "Customizable settings for users to choose their preferred time and format of updates",
      "Integration with Telegram for easy access and notifications",
    ],
    technologies: ["FastAPI", "Python", "Telegram Bot API", "NEA Weather API", "CronJob", "PostgreSQL", "Vercel", "Github Actions"],
    imageUrl: "/images/telegram_weather_bot.jpg",
    imageLabel: "Telegram weather bot project screenshot",
    sourceUrl: "https://github.com/mkhoo2/telegram-weather-bot",
    demoUrl: "https://t.me/sg_daily_weather_bot"
  },
  {
    name: "Strava Activity Renamer",
    description:
      "An automation that uses AI to update the names of newly created Strava activities.",
    purpose:
      "To give new Strava activities more descriptive, AI-generated names automatically.",
    category: "Automation",
    features: [
      "Detects newly created Strava activities",
      "Generates updated activity names with AI",
      "Updates activity names through the Strava API",
    ],
    technologies: [
      "Strava APIs",
      "FastAPI",
      "Next.js",
      "Vercel",
      "GitHub Actions",
      "CronJob",
      "PostgreSQL",
    ],
    imageUrl: "/images/strava_renamer_logo.png",
    imageLabel: "Strava Activity Renamer logo",
    sourceUrl: "https://github.com/mkhoo2/strava_renamer",
    demoUrl: "https://strava-renamer-frontend.vercel.app/",
  },
];
