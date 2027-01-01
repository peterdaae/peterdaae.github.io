// All site content lives here, so text can be updated without touching the components.

export const EMAIL = "peterhorndaae@gmail.com";

export const LINKS = {
  github: "https://github.com/peterdaae",
  linkedin: "https://www.linkedin.com/in/peter-daae-411823290/",
  stackoverflow: "https://stackoverflow.com/users/32412504",
};

// Projects with featured: true are shown first, under "Selected projects".
export const projectGroups = [
  {
    title: "iOS",
    projects: [
      {
        name: "Bergen GO!",
        repo: "BergenGO",
        featured: true,
        description: "Photo challenges around Bergen. You have to actually be there to complete them.",
        tech: "SwiftUI, SwiftData, MapKit",
      },
      {
        name: "SwiftHappens",
        repo: "swiftHappens-IOS-programming",
        description: "Small apps and exercises from my iOS course, collected in one project.",
        tech: "SwiftUI",
      },
      {
        name: "Gym Tracker",
        repo: "gymTracker",
        description: "Simple workout log for sets, reps and weight.",
        tech: "SwiftUI, SwiftData",
      },
      {
        name: "Task List",
        repo: "taskList",
        description: "To-do app with categories and search.",
        tech: "SwiftUI, SwiftData",
      },
      {
        name: "Bergen Bucket List",
        repo: "bergenBucketList",
        description: "Things to do in Bergen. Still working on it.",
        tech: "SwiftUI",
      },
    ],
  },
  {
    title: "React / React Native",
    projects: [
      {
        name: "ChallengeResolver",
        repo: "ChallengeResolver",
        featured: true,
        description: "Location-based challenge app for iOS and web, made with a friend for an exam.",
        tech: "React Native, Expo, Firebase",
      },
      {
        name: "SportsWorld",
        repo: "SportsWorld",
        featured: true,
        description: "Football club manager where you register players and buy them with the club's budget. Group exam with a friend.",
        tech: "React, TypeScript, C# / .NET, SQLite",
      },
      {
        name: "This website",
        repo: "peterdaae.github.io",
        description: "",
        tech: "React, Vite",
      },
    ],
  },
  {
    title: "Android",
    projects: [
      {
        name: "Jikan Anime List",
        repo: "JikanAnimeList",
        description: "Browse anime, look them up, save your own ideas and get random picks. Group exam with a friend.",
        tech: "Kotlin, Jetpack Compose, Room, Retrofit",
      },
    ],
  },
  {
    title: "Other",
    projects: [
      {
        name: "Sorting algorithms",
        repo: "PG4200-Exam-2026",
        description: "Comparing sorting algorithms on a real dataset.",
        tech: "Java",
      },
      {
        name: "JDBC exam",
        repo: "jdbc-examsolution-oop",
        description: "Java app with a MySQL database.",
        tech: "Java, MySQL",
      },
      {
        name: "Meat Market",
        repo: "meat-market-updated",
        description: "Web assignment in plain JavaScript.",
        tech: "JavaScript, HTML, CSS",
      },
    ],
  },
];

export const experience = [
  { period: "2025 – 2026", text: "Teaching assistant, Kristiania" },
  { period: "2024 – now", text: "Shift manager, Starbucks Bergen" },
  { period: "2022 – 2023", text: "Café manager, Kaffelade Stavanger" },
  { period: "2019 – 2021", text: "Barista and manager, Kaffelade Stavanger" },
];

export const education = [
  { period: "2024 – 2027", text: "Bachelor in IT, frontend and mobile development, Kristiania" },
  { period: "2023 – 2024", text: "Computer engineering, Universidad Europea" },
];
