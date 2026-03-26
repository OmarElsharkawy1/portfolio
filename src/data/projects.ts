export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  tags: string[];
  coverImage: string;
  role: string;
  platform: string;
  problem: string;
  solution: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  images: ProjectImage[];
  techStack: string[];
}

export const projects: Project[] = [
  {
    slug: "friday-musical-show",
    title: "Friday Musical Show",
    subtitle: "Staff-facing usher app for real-time QR ticket scanning, validation, and guest check-in at live theater events.",
    tags: ["Flutter", "Riverpod", "Clean Architecture", "Material 3"],
    coverImage: "/projects/friday-musical-show/valid-ticket.jpeg",
    role: "Senior Flutter Developer",
    platform: "iOS & Android",
    problem:
      "Live theater entry is a high-stakes, time-constrained operation. Hundreds of guests arrive within a 30-minute window, each holding a QR-coded ticket. Ushers needed to validate, check in, and seat guests before curtain \u2014 with zero tolerance for errors or delays. A slow app or false read cascades into a chaotic lobby and a delayed show.",
    solution:
      "A purpose-built mobile tool that reduces the scan-to-decision cycle to under 2 seconds. One scan. Instant haptic confirmation. Clear visual verdict. Check in or flag \u2014 then move to the next guest. The app is designed around a zero-navigation loop: the camera stays live, a bottom sheet overlays the verdict, and the usher never leaves the scanner screen.",
    highlights: [
      "3-state ticket validation: Valid (green), Already Entered (gold), Invalid (red)",
      "Haptic feedback fires on QR detection \u2014 before the API call \u2014 decoupling perceived speed from network latency",
      "Clean Architecture with strict layer separation survived multiple backend API shape changes mid-development",
      "Riverpod chosen over BLoC for compile-time safety, no BuildContext dependency, and built-in caching",
      "Defensive data parsing handles both snake_case and camelCase, nullable fields, and polymorphic response shapes",
      "Real-time seat occupancy dashboard with Checked In vs Pending tabs",
      "Persistent JWT auth with OS-level encrypted storage \u2014 session survives app restarts",
      "ANSI-colored API logging for rapid debugging during parallel backend development",
    ],
    metrics: [
      { label: "Scan-to-sheet latency", value: "< 2 seconds" },
      { label: "Release APK size", value: "~25 MB" },
      { label: "Architecture layers", value: "3 + Core" },
      { label: "API endpoints consumed", value: "10" },
      { label: "Bottom sheet states", value: "3" },
    ],
    images: [
      { src: "/projects/friday-musical-show/login-screen.jpeg", alt: "Login Screen", caption: "Login Screen" },
      { src: "/projects/friday-musical-show/register-screen.jpeg", alt: "Register Screen", caption: "Register Screen" },
      { src: "/projects/friday-musical-show/home-screen.jpeg", alt: "Home Screen", caption: "Today's Show with occupancy stats" },
      { src: "/projects/friday-musical-show/valid-ticket.jpeg", alt: "Valid Ticket", caption: "Valid Ticket \u2014 Check In" },
      { src: "/projects/friday-musical-show/invalid-ticket.jpeg", alt: "Invalid Ticket", caption: "Invalid QR \u2014 Reject" },
      { src: "/projects/friday-musical-show/show-checkedin-tab.jpeg", alt: "Checked In Tab", caption: "Checked In seats" },
      { src: "/projects/friday-musical-show/show-pending-tab.jpeg", alt: "Pending Tab", caption: "Pending seats" },
      { src: "/projects/friday-musical-show/all-shows-screen.jpeg", alt: "All Shows", caption: "All Events browser" },
      { src: "/projects/friday-musical-show/filter-shows-by-date.jpeg", alt: "Filter by Date", caption: "Filter shows by date" },
      { src: "/projects/friday-musical-show/show-times-bottomsheet.jpeg", alt: "Show Times", caption: "Show times bottom sheet" },
    ],
    techStack: [
      "Flutter",
      "Dart",
      "Riverpod",
      "GoRouter",
      "Dio",
      "Material 3",
      "Clean Architecture",
      "mobile_scanner",
      "flutter_secure_storage",
    ],
  },
];
