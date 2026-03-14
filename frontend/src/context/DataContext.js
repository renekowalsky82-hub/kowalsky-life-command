import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const DataContext = createContext(null);

// Seed data
const seedProjects = [
  { id: '1', project_name: 'Sereniq', category: 'business', importance: 5, energy_required: 'high', status: 'active', next_step: 'Complete MVP features', progress_status: 'on track', focus_level: 'high focus', last_updated: new Date().toISOString() },
  { id: '2', project_name: 'PaceLab', category: 'business', importance: 4, energy_required: 'medium', status: 'active', next_step: 'User testing phase', progress_status: 'on track', focus_level: 'maintain', last_updated: new Date().toISOString() },
  { id: '3', project_name: 'Terrace renovation', category: 'home', importance: 3, energy_required: 'high', status: 'paused', next_step: 'Get contractor quotes', progress_status: 'blocked', focus_level: 'not now', last_updated: new Date().toISOString() },
  { id: '4', project_name: 'Roon / Cloud system', category: 'home', importance: 3, energy_required: 'medium', status: 'active', next_step: 'Setup NAS integration', progress_status: 'slow', focus_level: 'low focus', last_updated: new Date().toISOString() },
  { id: '5', project_name: 'Strength training', category: 'health', importance: 4, energy_required: 'medium', status: 'active', next_step: 'Increase weight by 5%', progress_status: 'on track', focus_level: 'high focus', last_updated: new Date().toISOString() },
];

const seedLifeAreas = [
  { id: '1', name: 'Family', status: 'good', short_note: 'Regular quality time scheduled', focus_level: 'high focus' },
  { id: '2', name: 'Partnership', status: 'good', short_note: 'Communication is strong', focus_level: 'maintain' },
  { id: '3', name: 'Finances', status: 'needs attention', short_note: 'Review Q1 budget', focus_level: 'high focus' },
  { id: '4', name: 'Health', status: 'good', short_note: 'Consistent routine maintained', focus_level: 'maintain' },
  { id: '5', name: 'Nervous System / Recovery', status: 'needs attention', short_note: 'Need more sleep', focus_level: 'high focus' },
  { id: '6', name: 'Sport', status: 'good', short_note: '3x weekly training', focus_level: 'maintain' },
  { id: '7', name: 'Home', status: 'needs attention', short_note: 'Terrace project pending', focus_level: 'low focus' },
  { id: '8', name: 'Personal Development', status: 'good', short_note: 'Reading consistently', focus_level: 'low focus' },
];

const seedIdeas = [
  { id: '1', idea: 'Mobile app for Sereniq', category: 'business', note: 'Consider React Native' },
  { id: '2', idea: 'Weekend family hiking trip', category: 'personal', note: 'Check weather for next month' },
  { id: '3', idea: 'Smart home automation', category: 'home', note: 'Research Home Assistant' },
];

const STORAGE_KEYS = {
  projects: 'lcc_projects',
  lifeAreas: 'lcc_life_areas',
  ideas: 'lcc_ideas',
  weeklyReviews: 'lcc_weekly_reviews',
  currentPriorities: 'lcc_current_priorities',
  notNow: 'lcc_not_now',
};

export function DataProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [lifeAreas, setLifeAreas] = useState([]);
  const [ideas, setIdeas] = useState([]);
  const [weeklyReviews, setWeeklyReviews] = useState([]);
  const [currentPriorities, setCurrentPriorities] = useState([]);
  const [notNowItems, setNotNowItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const loadData = () => {
      const storedProjects = localStorage.getItem(STORAGE_KEYS.projects);
      const storedLifeAreas = localStorage.getItem(STORAGE_KEYS.lifeAreas);
      const storedIdeas = localStorage.getItem(STORAGE_KEYS.ideas);
      const storedReviews = localStorage.getItem(STORAGE_KEYS.weeklyReviews);
      const storedPriorities = localStorage.getItem(STORAGE_KEYS.currentPriorities);
      const storedNotNow = localStorage.getItem(STORAGE_KEYS.notNow);

      setProjects(storedProjects ? JSON.parse(storedProjects) : seedProjects);
      setLifeAreas(storedLifeAreas ? JSON.parse(storedLifeAreas) : seedLifeAreas);
      setIdeas(storedIdeas ? JSON.parse(storedIdeas) : seedIdeas);
      setWeeklyReviews(storedReviews ? JSON.parse(storedReviews) : []);
      setCurrentPriorities(storedPriorities ? JSON.parse(storedPriorities) : []);
      setNotNowItems(storedNotNow ? JSON.parse(storedNotNow) : []);
      setIsLoaded(true);
    };

    loadData();
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
    }
  }, [projects, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEYS.lifeAreas, JSON.stringify(lifeAreas));
    }
  }, [lifeAreas, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEYS.ideas, JSON.stringify(ideas));
    }
  }, [ideas, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEYS.weeklyReviews, JSON.stringify(weeklyReviews));
    }
  }, [weeklyReviews, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEYS.currentPriorities, JSON.stringify(currentPriorities));
    }
  }, [currentPriorities, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEYS.notNow, JSON.stringify(notNowItems));
    }
  }, [notNowItems, isLoaded]);

  // Project CRUD
  const addProject = useCallback((project) => {
    const newProject = { 
      ...project, 
      id: Date.now().toString(),
      last_updated: new Date().toISOString(),
      progress_status: project.progress_status || 'on track'
    };
    setProjects(prev => [...prev, newProject]);
    return newProject;
  }, []);

  const updateProject = useCallback((id, updates) => {
    setProjects(prev => prev.map(p => p.id === id ? { 
      ...p, 
      ...updates, 
      last_updated: new Date().toISOString() 
    } : p));
  }, []);

  const deleteProject = useCallback((id) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  }, []);

  // Life Area CRUD
  const addLifeArea = useCallback((area) => {
    const newArea = { ...area, id: Date.now().toString() };
    setLifeAreas(prev => [...prev, newArea]);
    return newArea;
  }, []);

  const updateLifeArea = useCallback((id, updates) => {
    setLifeAreas(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  }, []);

  const deleteLifeArea = useCallback((id) => {
    setLifeAreas(prev => prev.filter(a => a.id !== id));
  }, []);

  // Ideas CRUD
  const addIdea = useCallback((idea) => {
    const newIdea = { ...idea, id: Date.now().toString() };
    setIdeas(prev => [...prev, newIdea]);
    return newIdea;
  }, []);

  const updateIdea = useCallback((id, updates) => {
    setIdeas(prev => prev.map(i => i.id === id ? { ...i, ...updates } : i));
  }, []);

  const deleteIdea = useCallback((id) => {
    setIdeas(prev => prev.filter(i => i.id !== id));
  }, []);

  // Weekly Review
  const addWeeklyReview = useCallback((review) => {
    const newReview = { 
      ...review, 
      id: Date.now().toString(),
      date: new Date().toISOString()
    };
    setWeeklyReviews(prev => [newReview, ...prev]);
    setCurrentPriorities(review.priorities || []);
    return newReview;
  }, []);

  // Not Now CRUD
  const addNotNowItem = useCallback((item) => {
    const newItem = { ...item, id: Date.now().toString(), created_at: new Date().toISOString() };
    setNotNowItems(prev => [...prev, newItem]);
    return newItem;
  }, []);

  const updateNotNowItem = useCallback((id, updates) => {
    setNotNowItems(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item));
  }, []);

  const deleteNotNowItem = useCallback((id) => {
    setNotNowItems(prev => prev.filter(item => item.id !== id));
  }, []);

  // Export/Import
  const exportData = useCallback(() => {
    const data = {
      projects,
      lifeAreas,
      ideas,
      weeklyReviews,
      currentPriorities,
      notNowItems,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `life-command-center-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [projects, lifeAreas, ideas, weeklyReviews, currentPriorities, notNowItems]);

  const importData = useCallback((jsonData) => {
    try {
      const data = JSON.parse(jsonData);
      if (data.projects) setProjects(data.projects);
      if (data.lifeAreas) setLifeAreas(data.lifeAreas);
      if (data.ideas) setIdeas(data.ideas);
      if (data.weeklyReviews) setWeeklyReviews(data.weeklyReviews);
      if (data.currentPriorities) setCurrentPriorities(data.currentPriorities);
      if (data.notNowItems) setNotNowItems(data.notNowItems);
      return true;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  }, []);

  const value = {
    // Data
    projects,
    lifeAreas,
    ideas,
    weeklyReviews,
    currentPriorities,
    notNowItems,
    isLoaded,
    // Project actions
    addProject,
    updateProject,
    deleteProject,
    // Life Area actions
    addLifeArea,
    updateLifeArea,
    deleteLifeArea,
    // Ideas actions
    addIdea,
    updateIdea,
    deleteIdea,
    // Weekly Review actions
    addWeeklyReview,
    // Not Now actions
    addNotNowItem,
    updateNotNowItem,
    deleteNotNowItem,
    // Export/Import
    exportData,
    importData,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
