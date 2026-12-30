// All site content lives here, so text can be updated without touching the components.

export const EMAIL = "peterhorndaae@gmail.com";

export const LINKS = {
  github: "https://github.com/peterdaae",
  linkedin: "https://www.linkedin.com/in/peter-daae-411823290/",
  stackoverflow: "https://stackoverflow.com/users/32412504",
};

export const projectGroups = [
  {
    title: "iOS · Swift",
    projects: [
      {
        name: "Bergen GO!",
        repo: "BergenGO",
        description:
          "Location-based photo challenge and memory app. Complete challenges within 200 m, earn points and levels, and collect photos as memories. Live weather and address search from open Norwegian APIs.",
        tags: ["SwiftUI", "SwiftData", "MapKit", "Core Location", "MVVM", "async/await"],
        featured: true,
      },
      {
        name: "SwiftHappens",
        repo: "swiftHappens-IOS-programming",
        description:
          "A collection of SwiftUI features from the iOS programming course: API clients, JSON decoding, camera and photo picker, and MapKit.",
        tags: ["SwiftUI", "REST APIs", "MapKit", "PhotosUI"],
      },
      {
        name: "Gym Tracker",
        repo: "gymTracker",
        description: "A lightweight workout log. Log workouts with exercises, sets, reps and weight.",
        tags: ["SwiftUI", "SwiftData"],
      },
      {
        name: "Task List",
        repo: "taskList",
        description:
          "To-do app with categories, progress tracking, filtering and search.",
        tags: ["SwiftUI", "SwiftData"],
      },
      {
        name: "Bergen Bucket List",
        repo: "bergenBucketList",
        description: "Discover things to do in Bergen, starting with restaurants. Work in progress.",
        tags: ["SwiftUI"],
      },
    ],
  },
  {
    title: "React · React Native",
    projects: [
      {
        name: "ChallengeResolver",
        repo: "ChallengeResolver",
        description:
          "Cross-platform location challenge app for iOS and web. GPS radius checks, photo uploads, Google Sign-In, interactive maps, likes and comments, secured with Firebase rules.",
        tags: ["React Native", "Expo", "TypeScript", "Firebase", "NativeWind", "React Query"],
        featured: true,
      },
      {
        name: "This portfolio",
        repo: "peterdaae.github.io",
        description: "The site you're on. Built with React and Vite, deployed to GitHub Pages with GitHub Actions.",
        tags: ["React", "Vite", "CSS", "GitHub Actions"],
      },
    ],
  },
  {
    title: "Other",
    projects: [
      {
        name: "Algorithms & Data Structures",
        repo: "PG4200-Exam-2026",
        description:
          "Sorting algorithms implemented and benchmarked on a real dataset: bubble, insertion, merge and quicksort with four pivot strategies.",
        tags: ["Java", "Maven"],
      },
      {
        name: "JDBC Exam Solution",
        repo: "jdbc-examsolution-oop",
        description: "Object-oriented Java application backed by a MySQL database through JDBC.",
        tags: ["Java", "JDBC", "MySQL"],
      },
      {
        name: "Meat Market",
        repo: "meat-market-updated",
        description: "Web application in plain JavaScript, HTML and CSS.",
        tags: ["JavaScript", "HTML", "CSS"],
      },
    ],
  },
];

export const skills = [
  { label: "iOS", items: ["Swift", "SwiftUI", "SwiftData", "MapKit", "Core Location", "Xcode"] },
  { label: "React", items: ["React", "React Native", "Expo", "TypeScript", "JavaScript", "Tailwind / NativeWind"] },
  { label: "Backend & data", items: ["Firebase", "C# / .NET", "SQL", "SQLite", "REST APIs"] },
  { label: "Also", items: ["Java", "Kotlin / Jetpack Compose", "C (C89)", "Python", "Git"] },
];

export const experience = [
  {
    period: "Aug 2025 – Jun 2026",
    role: "Teaching Assistant",
    place: "Kristiania, Bergen",
    text: "Taught and guided first-year students in programming and web development through lab sessions and one-on-one follow-up.",
  },
  {
    period: "Apr 2024 – Present",
    role: "Shift Manager",
    place: "Starbucks, Bergen",
    text: "Leading shifts, delegating tasks and keeping quality high in a very busy café.",
  },
  {
    period: "2019 – 2023",
    role: "Café Manager",
    place: "Kaffelade, Stavanger",
    text: "Managed staff, payroll, inventory and private events.",
  },
];

export const education = [
  {
    period: "2024 – 2027",
    role: "Bachelor in IT – Frontend and Mobile Development",
    place: "Kristiania, Bergen",
  },
  {
    period: "2023 – 2024",
    role: "Computer Engineering",
    place: "Universidad Europea",
  },
];
