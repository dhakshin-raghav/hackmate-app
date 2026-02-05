import { create } from 'zustand';
import { Hackathon, TeammateRequest, Team, Resource, Notification } from '../types';

interface AppStore {
  // Hackathons
  hackathons: Hackathon[];
  filteredHackathons: Hackathon[];
  hackathonFilters: {
    search: string;
    platforms: string[];
    dateRange: { start: string; end: string } | null;
    prizeRange: { min: number; max: number } | null;
    locationTypes: string[];
    themes: string[];
  };
  
  // Teammate Requests
  teammateRequests: TeammateRequest[];
  filteredTeammateRequests: TeammateRequest[];
  
  // Teams
  teams: Team[];
  userTeams: Team[];
  
  // Resources
  resources: Resource[];
  
  // Notifications
  notifications: Notification[];
  unreadNotificationCount: number;
  
  // Bookmarks
  bookmarkedHackathons: string[];
  
  // Actions
  setHackathons: (hackathons: Hackathon[]) => void;
  setHackathonFilters: (filters: Partial<AppStore['hackathonFilters']>) => void;
  filterHackathons: () => void;
  toggleBookmark: (hackathonId: string) => void;
  
  setTeammateRequests: (requests: TeammateRequest[]) => void;
  addTeammateRequest: (request: TeammateRequest) => void;
  updateTeammateRequest: (id: string, updates: Partial<TeammateRequest>) => void;
  
  setTeams: (teams: Team[]) => void;
  addTeam: (team: Team) => void;
  updateTeam: (id: string, updates: Partial<Team>) => void;
  
  setResources: (resources: Resource[]) => void;
  addResource: (resource: Resource) => void;
  
  setNotifications: (notifications: Notification[]) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
}

export const useAppStore = create<AppStore>((set, get) => ({
  // Initial state
  hackathons: [],
  filteredHackathons: [],
  hackathonFilters: {
    search: '',
    platforms: [],
    dateRange: null,
    prizeRange: null,
    locationTypes: [],
    themes: [],
  },
  
  teammateRequests: [],
  filteredTeammateRequests: [],
  
  teams: [],
  userTeams: [],
  
  resources: [],
  
  notifications: [],
  unreadNotificationCount: 0,
  
  bookmarkedHackathons: [],
  
  // Hackathon actions
  setHackathons: (hackathons) => {
    set({ hackathons });
    get().filterHackathons();
  },
  
  setHackathonFilters: (filters) => {
    const currentFilters = get().hackathonFilters;
    set({ hackathonFilters: { ...currentFilters, ...filters } });
    get().filterHackathons();
  },
  
  filterHackathons: () => {
    const { hackathons, hackathonFilters } = get();
    let filtered = [...hackathons];
    
    // Search filter
    if (hackathonFilters.search) {
      const search = hackathonFilters.search.toLowerCase();
      filtered = filtered.filter(h => 
        h.title.toLowerCase().includes(search) ||
        h.description.toLowerCase().includes(search) ||
        h.themes.some(theme => theme.toLowerCase().includes(search))
      );
    }
    
    // Platform filter
    if (hackathonFilters.platforms.length > 0) {
      filtered = filtered.filter(h => 
        hackathonFilters.platforms.includes(h.platform)
      );
    }
    
    // Location type filter
    if (hackathonFilters.locationTypes.length > 0) {
      filtered = filtered.filter(h => 
        hackathonFilters.locationTypes.includes(h.location)
      );
    }
    
    // Theme filter
    if (hackathonFilters.themes.length > 0) {
      filtered = filtered.filter(h => 
        h.themes.some(theme => hackathonFilters.themes.includes(theme))
      );
    }
    
    // Prize range filter
    if (hackathonFilters.prizeRange) {
      filtered = filtered.filter(h => 
        h.prize >= hackathonFilters.prizeRange!.min &&
        h.prize <= hackathonFilters.prizeRange!.max
      );
    }
    
    // Date range filter
    if (hackathonFilters.dateRange) {
      const startDate = new Date(hackathonFilters.dateRange.start);
      const endDate = new Date(hackathonFilters.dateRange.end);
      filtered = filtered.filter(h => {
        const hackathonStart = new Date(h.startDate);
        const hackathonEnd = new Date(h.endDate);
        return hackathonStart >= startDate && hackathonEnd <= endDate;
      });
    }
    
    set({ filteredHackathons: filtered });
  },
  
  toggleBookmark: (hackathonId) => {
    const { bookmarkedHackathons, hackathons } = get();
    const isBookmarked = bookmarkedHackathons.includes(hackathonId);
    
    const newBookmarks = isBookmarked 
      ? bookmarkedHackathons.filter(id => id !== hackathonId)
      : [...bookmarkedHackathons, hackathonId];
    
    // Update hackathons array
    const updatedHackathons = hackathons.map(h => 
      h.id === hackathonId ? { ...h, isBookmarked: !isBookmarked } : h
    );
    
    set({ 
      bookmarkedHackathons: newBookmarks,
      hackathons: updatedHackathons
    });
    get().filterHackathons();
  },
  
  // Teammate request actions
  setTeammateRequests: (requests) => set({ 
    teammateRequests: requests,
    filteredTeammateRequests: requests
  }),
  
  addTeammateRequest: (request) => {
    const { teammateRequests } = get();
    const newRequests = [request, ...teammateRequests];
    set({ 
      teammateRequests: newRequests,
      filteredTeammateRequests: newRequests
    });
  },
  
  updateTeammateRequest: (id, updates) => {
    const { teammateRequests, filteredTeammateRequests } = get();
    
    const updateRequest = (req: TeammateRequest) => 
      req.id === id ? { ...req, ...updates } : req;
    
    set({
      teammateRequests: teammateRequests.map(updateRequest),
      filteredTeammateRequests: filteredTeammateRequests.map(updateRequest)
    });
  },
  
  // Team actions
  setTeams: (teams) => set({ teams }),
  
  addTeam: (team) => {
    const { teams } = get();
    set({ teams: [team, ...teams] });
  },
  
  updateTeam: (id, updates) => {
    const { teams } = get();
    set({
      teams: teams.map(team => 
        team.id === id ? { ...team, ...updates } : team
      )
    });
  },
  
  // Resource actions
  setResources: (resources) => set({ resources }),
  
  addResource: (resource) => {
    const { resources } = get();
    set({ resources: [resource, ...resources] });
  },
  
  // Notification actions
  setNotifications: (notifications) => {
    const unreadCount = notifications.filter(n => !n.read).length;
    set({ notifications, unreadNotificationCount: unreadCount });
  },
  
  markNotificationAsRead: (id) => {
    const { notifications } = get();
    const updated = notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    );
    const unreadCount = updated.filter(n => !n.read).length;
    set({ notifications: updated, unreadNotificationCount: unreadCount });
  },
  
  markAllNotificationsAsRead: () => {
    const { notifications } = get();
    const updated = notifications.map(n => ({ ...n, read: true }));
    set({ notifications: updated, unreadNotificationCount: 0 });
  },
}));