import { Hackathon, TeammateRequest, Team, User, Resource, Notification } from '../types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@mit.edu',
    college: 'MIT',
    graduationYear: 2025,
    major: 'Computer Science',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=2563eb&color=fff',
    bio: 'Passionate about AI and Web Development',
    skills: ['React', 'TypeScript', 'Python', 'AI/ML'],
    githubUrl: 'https://github.com/johndoe',
    linkedinUrl: 'https://linkedin.com/in/johndoe'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    email: 'sarah@stanford.edu',
    college: 'Stanford University',
    graduationYear: 2026,
    major: 'Data Science',
    avatar: 'https://ui-avatars.com/api/?name=Sarah+Chen&background=16a34a&color=fff',
    bio: 'Machine Learning enthusiast and hackathon veteran',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'R'],
    githubUrl: 'https://github.com/sarahchen',
    linkedinUrl: 'https://linkedin.com/in/sarahchen'
  },
  {
    id: '3',
    name: 'Alex Rodriguez',
    email: 'alex@berkeley.edu',
    college: 'UC Berkeley',
    graduationYear: 2025,
    major: 'Electrical Engineering',
    avatar: 'https://ui-avatars.com/api/?name=Alex+Rodriguez&background=7c3aed&color=fff',
    bio: 'Hardware and IoT developer',
    skills: ['C++', 'Arduino', 'IoT', 'Hardware Design'],
    githubUrl: 'https://github.com/alexrodriguez'
  }
];

// Mock Hackathons
export const mockHackathons: Hackathon[] = [
  {
    id: '1',
    title: 'AI Innovation Challenge 2026',
    platform: 'Devpost',
    description: 'Build the next generation of AI applications that will transform industries and improve lives.',
    startDate: '2026-03-15T09:00:00Z',
    endDate: '2026-03-17T21:00:00Z',
    prize: 50000,
    location: 'Online',
    themes: ['AI/ML', 'Healthcare', 'Innovation'],
    eligibility: ['Students', 'Professionals'],
    status: 'Upcoming',
    externalUrl: 'https://devpost.com/ai-challenge',
    isBookmarked: true,
    schedule: [
      { time: '09:00', event: 'Opening Ceremony', description: 'Welcome and introduction' },
      { time: '10:00', event: 'Hacking Begins', description: 'Start working on your projects' },
      { time: '12:00', event: 'Lunch Break', description: 'Network with other participants' },
      { time: '15:00', event: 'Workshop: AI Ethics', description: 'Learn about responsible AI development' },
    ]
  },
  {
    id: '2',
    title: 'Sustainable Tech Hackathon',
    platform: 'MLH',
    description: 'Create innovative solutions for environmental challenges and climate change.',
    startDate: '2026-04-20T10:00:00Z',
    endDate: '2026-04-22T18:00:00Z',
    prize: 25000,
    location: 'Hybrid',
    locationCity: 'San Francisco',
    themes: ['Sustainability', 'Climate', 'Environment'],
    eligibility: ['Students'],
    status: 'Upcoming',
    externalUrl: 'https://mlh.io/sustainable-tech',
    isBookmarked: false
  },
  {
    id: '3',
    title: 'FinTech Revolution 2026',
    platform: 'HackerEarth',
    description: 'Revolutionize financial services with blockchain and AI technologies.',
    startDate: '2026-05-10T09:00:00Z',
    endDate: '2026-05-12T20:00:00Z',
    prize: 75000,
    location: 'In-person',
    locationCity: 'New York',
    themes: ['FinTech', 'Blockchain', 'AI'],
    eligibility: ['Students', 'Professionals'],
    status: 'Upcoming',
    externalUrl: 'https://hackerearth.com/fintech-revolution',
    isBookmarked: false
  },
  {
    id: '4',
    title: 'Healthcare Innovation Hub',
    platform: 'Devpost',
    description: 'Develop solutions to improve healthcare accessibility and patient outcomes.',
    startDate: '2026-06-01T08:00:00Z',
    endDate: '2026-06-03T19:00:00Z',
    prize: 40000,
    location: 'Online',
    themes: ['Healthcare', 'Innovation', 'AI/ML'],
    eligibility: ['Students'],
    status: 'Upcoming',
    externalUrl: 'https://devpost.com/healthcare-hub',
    isBookmarked: true
  },
  {
    id: '5',
    title: 'Web3 Gaming Challenge',
    platform: 'Gitcoin',
    description: 'Build the future of gaming with blockchain and NFT technologies.',
    startDate: '2026-02-28T12:00:00Z',
    endDate: '2026-03-02T23:59:00Z',
    prize: 60000,
    location: 'Online',
    themes: ['Web3', 'Gaming', 'NFTs', 'Blockchain'],
    eligibility: ['Students', 'Professionals'],
    status: 'Live',
    externalUrl: 'https://gitcoin.co/web3-gaming',
    isBookmarked: true
  }
];

// Mock Teammate Requests
export const mockTeammateRequests: TeammateRequest[] = [
  {
    id: '1',
    userId: '2',
    user: mockUsers[1],
    title: 'Looking for AI/ML Expert for FinTech Hackathon',
    description: 'Need someone with strong machine learning background to help build a fraud detection system. Experience with TensorFlow or PyTorch preferred.',
    hackathonId: '3',
    hackathon: mockHackathons[2],
    requiredSkills: ['Machine Learning', 'Python', 'TensorFlow'],
    preferredSkills: ['FinTech', 'Data Science'],
    teamSize: 4,
    currentTeamSize: 2,
    experienceLevel: 'Intermediate',
    deadline: '2026-04-15T23:59:00Z',
    postedDate: '2026-02-01T10:00:00Z',
    interestedUsers: [],
    status: 'Open'
  },
  {
    id: '2',
    userId: '3',
    user: mockUsers[2],
    title: 'Frontend Developer for Healthcare App',
    description: 'Building a mobile app for patient monitoring. Looking for someone skilled in React Native and UI/UX design.',
    hackathonId: '4',
    hackathon: mockHackathons[3],
    requiredSkills: ['React Native', 'JavaScript', 'UI/UX'],
    preferredSkills: ['Healthcare', 'Mobile Development'],
    teamSize: 3,
    currentTeamSize: 1,
    experienceLevel: 'Beginner',
    deadline: '2026-05-20T23:59:00Z',
    postedDate: '2026-01-28T14:30:00Z',
    interestedUsers: ['1'],
    status: 'Open'
  }
];

// Mock Teams
export const mockTeams: Team[] = [
  {
    id: '1',
    name: 'AI Innovators',
    hackathonId: '1',
    hackathon: mockHackathons[0],
    members: [mockUsers[0], mockUsers[1]],
    description: 'Building an AI-powered study assistant for students',
    techStack: ['Python', 'TensorFlow', 'React', 'Node.js'],
    status: 'Formed',
    createdDate: '2026-01-20T16:00:00Z'
  },
  {
    id: '2',
    name: 'Green Solutions',
    hackathonId: '2',
    hackathon: mockHackathons[1],
    members: [mockUsers[2]],
    description: 'Developing IoT solutions for smart energy management',
    techStack: ['Arduino', 'React', 'Firebase', 'IoT'],
    status: 'Forming',
    createdDate: '2026-02-01T12:00:00Z'
  }
];

// Mock Resources
export const mockResources: Resource[] = [
  {
    id: '1',
    title: 'React Native Starter Template',
    description: 'A comprehensive starter template for React Native projects with navigation, authentication, and state management.',
    type: 'Code',
    authorId: '1',
    author: mockUsers[0],
    category: 'Mobile Development',
    tags: ['React Native', 'TypeScript', 'Navigation'],
    githubUrl: 'https://github.com/example/rn-starter',
    upvotes: 45,
    downvotes: 2,
    commentCount: 12,
    uploadDate: '2026-01-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'Machine Learning Cheat Sheet',
    description: 'Quick reference for common ML algorithms and their use cases.',
    type: 'Document',
    authorId: '2',
    author: mockUsers[1],
    category: 'Machine Learning',
    tags: ['ML', 'Algorithms', 'Reference'],
    fileUrl: 'https://example.com/ml-cheatsheet.pdf',
    upvotes: 89,
    downvotes: 5,
    commentCount: 23,
    uploadDate: '2026-01-10T14:30:00Z'
  }
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: '1',
    userId: '1',
    type: 'teammate_request',
    title: 'New Teammate Request',
    message: 'Sarah wants to join your team for AI Challenge',
    data: { requestId: '1', hackathonId: '1' },
    read: false,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    userId: '1',
    type: 'hackathon_reminder',
    title: 'Hackathon Starting Soon',
    message: 'AI Innovation Challenge starts in 3 days',
    data: { hackathonId: '1' },
    read: false,
    createdAt: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: '3',
    userId: '1',
    type: 'team_invite',
    title: 'Team Invitation',
    message: 'You have been invited to join Green Solutions team',
    data: { teamId: '2' },
    read: true,
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];