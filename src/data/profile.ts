export interface ProfileData {
  handle: string;
  displayName: string;
  role: string;
  tagline: string;
  location: string;
  status: {
    online: boolean;
    text: string;
  };
  bio: string;
  aboutStory: string[];
  email: string;
}

export const profileData: ProfileData = {
  handle: "sh4d3x",
  displayName: "sh4d3x",
  role: "Systems Engineer & Software Developer",
  tagline: "Building high-performance software, ARM64 kernel customizations, and modern web architectures.",
  location: "Indonesia",
  status: {
    online: true,
    text: "Systems nominal & active"
  },
  bio: "Software developer with deep interest in low-level Linux/Android kernel tuning, high-performance system tooling like ZENORA, and modern clean web applications.",
  aboutStory: [
    "Driven by curiosity for system architecture from low-level ARM64 kernel mechanisms up to responsive modern user interfaces.",
    "Specialized in custom system utilities, kernel performance tuning, memory and scheduler optimizations, and building clean web interfaces with React and TypeScript.",
    "Committed to dark minimal aesthetics, clean maintainable code, and high-performance software execution without unnecessary overhead."
  ],
  email: "sh4d3x.dev@gmail.com"
};
