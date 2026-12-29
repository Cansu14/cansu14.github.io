// Your CV content. This is the only file you need to edit.
const profile = {
  name: 'Cansu Akkaya',
  role: 'Android Developer',
  email: 'akkayacansu386@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/cansu-a-589b9224b',
  githubUrl: 'https://github.com/Cansu14',
  skillGroups: [
    { title: 'Mobile', accent: 'violet', items: ['Kotlin', 'Jetpack Compose', 'Compose Multiplatform'] },
    { title: 'Libraries', accent: 'blue', items: ['Ktor', 'Retrofit', 'Koin', 'Supabase', 'Room'] },
    { title: 'Architecture', accent: 'green', items: ['MVI', 'MVVM'] },
    { title: 'Tools', accent: 'orange', items: ['Git', 'GitHub'] },
  ],
  projects: [
    {
      // Private repository: no url, so no link is shown.
      name: 'Tour Guide',
      icon: 'pin',
      accent: 'violet',
      description: 'Discover what to see in tourist cities, with ideas and background on every area.',
      highlights: ['Lists places to visit in each city', 'Gives ideas and information about each area'],
      tags: ['Compose Multiplatform', 'Ktor', 'Koin', 'MVI'],
      isPrivate: true,
      screenshots: [
        { src: './src/assets/tour-guide-1.jpg', alt: 'Cities list screen' },
        { src: './src/assets/tour-guide-2.jpg', alt: 'City home screen' },
        { src: './src/assets/tour-guide-3.jpg', alt: 'Landmark detail with audio' },
      ],
    },
    {
      name: 'Word Practice',
      icon: 'book',
      accent: 'blue',
      url: 'https://github.com/Cansu14/WordPracticeApp',
      description: 'A personal dictionary that turns your own words into practice sessions.',
      highlights: ['Add your own words', 'Practise them and track your progress'],
      tags: ['Compose Multiplatform', 'Supabase', 'Ktor', 'Koin', 'MVI'],
    },
    {
      name: 'Planner',
      icon: 'calendar',
      accent: 'pink',
      url: 'https://github.com/Cansu14/PlannerApp',
      description: 'A pastel planner for Android and iOS with daily, weekly and monthly views.',
      highlights: ['Plan by hour, week or month', 'Light and dark mode with theme colors'],
      tags: ['Compose Multiplatform', 'Room', 'Koin', 'MVI'],
    },
  ],
  // Empty sections are hidden. Entry: { title, place, period }
  experience: [],
  education: [],
};

export function createProfileSource() {
  return { fetch: async () => structuredClone(profile) };
}
