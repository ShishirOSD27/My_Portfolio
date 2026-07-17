const portfolioData = {
  personalInfo: {
    name: "Shishir",
    title: "Full Stack Software & Android Developer",
    intro: "Crafting high-performance Android applications and modern web solutions with a focus on user experience and scalable architecture.",
    about: "I am a dedicated Software Developer with a passion for building functional and aesthetically pleasing digital products. With expertise in Android development and modern web technologies, I bridge the gap between complex backend logic and intuitive frontend design.",
    journey: "Starting my journey in 2023, I've focused on mastering Android Studio and Web technologies. Every project has been a learning step towards professional excellence.",
    goals: "My goal is to create applications that solve real-world problems while maintaining the highest standards of code quality and design aesthetics.",
    experienceYears: "3 Years+",
    completedProjects: "5+",
    happyClients: "5+",
    resumeUrl: "assets/Sazzad habib_cv.pdf", // আপলোড করা সিভির পাথ অথবা গুগল ড্রাইভের শেয়ার লিঙ্ক বসান (e.g. assets/cv.pdf or https://drive.google.com/...)
    profileImage: "assets/profile.jpg"
  },
  socialLinks: {
    github: "https://github.com/ShishirOSD27",
    linkedin: "https://www.linkedin.com/in/md-shishir-a796a035b/",
    facebook: "https://www.facebook.com/Md.Shishir27",
    whatsapp: "https://wa.me/+8801741043027",
    email: "shishir734427@gmail.com"
  },
  skills: [
    { category: "Android Development", items: ["Java", "Android Studio", "XML", "Firebase", "Material Design"] },
    { category: "API Integration", items: ["REST API", "Retrofit", "JSON", "OAuth"] },
    { category: "Programming Languages", items: ["Java", "PHP", "XML"] },
    { category: "Database Knowledge", items: ["MySQL", "Supabase", "SQLite", "Firebase Firestore", "Room Database"] },
    { category: "Tools & Platforms", items: ["Git/GitHub", "Android SDK", "XAMPP", "VS Code"] }
  ],
  services: [
    {
      title: "Android App Development",
      description: "Custom native Android applications built with Java, focusing on performance and material design.",
      icon: "fa-android"
    },

    {
      title: "Backend Integration",
      description: "Secure and scalable backend systems using PHP or Node.js with real-time database integration.",
      icon: "fa-server"
    },

    {
      title: "Bug Fixing",
      description: "Identifying and resolving complex bugs in existing Android apps or web applications.",
      icon: "fa-bug"
    }
  ],
  projects: [
    {
      id: 1,
      title: "Note App",
      category: "Android",
      description: "A fully customizable note app with firebase integration .",
      tech: ["Java", "Firebase", "Stripe API","SQLite"],
      features: [" List Note", "Search Note", "Store video", "Store notes with image and sound"],
      image: "assets/Note.png",
      github: "#",
      live: "#",
      apk: "https://drive.google.com/drive/folders/1Mnc37oNJtMzgneUKq3FG_Zt1y6fhdyIu"
    },

    {
      id: 2,
      title: "BMi Calculator",
      category: "Android",
      description: "A fully customizable bmi calculator app.",
      tech: ["Java", "XML"],
      features: ["Calculate BMI", "Display Bmi Result"],
      image: "assets/BMI.jpg",
      github: "#",
      live: "#",
      apk: "https://drive.google.com/drive/folders/1Mnc37oNJtMzgneUKq3FG_Zt1y6fhdyIu"
    },

    {
      id: 3,
      title: "HabitFlow",
      category: "Android",
      description: "A fully customizable habit tracking app.",
      tech: ["Java", "XML","Notifation API","Custome Progress Tree","Custome Progress Bar"],
      features: ["Track Habits", "Display Progress"],
      image: "assets/HabitFlow.jpeg",
      github: "#",
      live: "#",
      apk: "https://drive.google.com/file/d/1b3j194DdGdACK54XPUL-hWCU8ORXKP8C/view?usp=drive_link"
    },
    {
      id: 4,
      title: "Pipe Bloom",
      category: "Android",
      description: "A fully customizable habit tracking app.",
      tech: ["Java", "XML","1000+ Levels","Achievements","Custome themes"],
      features: ["Funny Game", "Display Progress","1000+ Levels","Achievements","Custome themes"],
      image: "assets/Pipe Bloom.jpg",
      github: "#",
      live: "#",
      apk: "https://drive.google.com/file/d/1b3j194DdGdACK54XPUL-https://drive.google.com/file/d/1hkH2cOhc8xlONCVbkovOJPRtAeFdxnN4/view?usp=drive_link/view?usp=drive_link"
    }
  ],
  experience: [
    {
      period: "2026 - Present",
      role: "Andriod app developer",
      company: "Remote / Global",
      description: "Providing high-quality andriod app development and custome app development for clients around the world"
    },
    {
      period: "2024 - 2025",
      role: "Android Developer",
      company: "Tech Innovations",
      description: "Developed and maintained several native Android applications, integrating complex APIs and Firebase services."
    },
    {
      period: "2023 - 2024",
      role: "Software Engineering Student",
      company: "Learning Journey",
      description: "Focused on mastering Java, Android Studio, and web technologies through intensive self-study and projects."
    }
  ],
  testimonials: [
    {
      name: "John Doe",
      role: "CEO, TechFlow",
      comment: "Shishir delivered an outstanding Android app that exceeded our expectations. Highly recommended!",
      avatar: "https://i.pravatar.cc/150?u=1"
    },
    {
      name: "Sarah Smith",
      role: "Founder, GreenLeaf",
      comment: "The UI/UX design Shishir created for our platform is simply beautiful and very easy to use.",
      avatar: "https://i.pravatar.cc/150?u=2"
    }
  ]
};
