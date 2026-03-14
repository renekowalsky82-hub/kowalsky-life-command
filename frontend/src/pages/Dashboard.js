import { useData } from '../context/DataContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { motion } from 'framer-motion';
import { Target, Focus, Eye, EyeOff, Minus, CalendarCheck, Folder, Tent } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.04 }
  }
};

const item = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0 }
};

// Focus level configuration
const focusConfig = {
  'high focus': { 
    label: 'High Focus', 
    bg: 'bg-zinc-900', 
    text: 'text-white',
    border: 'border-zinc-900',
    cardBg: 'bg-zinc-900',
    cardText: 'text-white',
    icon: Focus
  },
  'maintain': { 
    label: 'Maintain', 
    bg: 'bg-blue-100', 
    text: 'text-blue-800',
    border: 'border-blue-200',
    cardBg: 'bg-white',
    cardText: 'text-zinc-800',
    icon: Minus
  },
  'low focus': { 
    label: 'Low Focus', 
    bg: 'bg-zinc-100', 
    text: 'text-zinc-500',
    border: 'border-zinc-200',
    cardBg: 'bg-zinc-50',
    cardText: 'text-zinc-500',
    icon: EyeOff
  },
  'not now': { 
    label: 'Not Now', 
    bg: 'bg-zinc-50', 
    text: 'text-zinc-400',
    border: 'border-zinc-100',
    cardBg: 'bg-zinc-50',
    cardText: 'text-zinc-400',
    icon: EyeOff
  },
};

function FocusBadge({ level }) {
  const config = focusConfig[level] || focusConfig['maintain'];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded ${config.bg} ${config.text}`}>
      {config.label}
    </span>
  );
}

function FocusItem({ name, type, focusLevel, subtitle }) {
  const config = focusConfig[focusLevel] || focusConfig['maintain'];
  const isHighFocus = focusLevel === 'high focus';
  
  return (
    <div className={`flex items-center justify-between py-2 ${isHighFocus ? '' : 'opacity-80'}`}>
      <div className="flex items-center gap-2">
        {type === 'project' ? (
          <Folder className={`w-4 h-4 ${isHighFocus ? 'text-zinc-700' : 'text-zinc-400'}`} strokeWidth={1.5} />
        ) : (
          <Tent className={`w-4 h-4 ${isHighFocus ? 'text-zinc-700' : 'text-zinc-400'}`} strokeWidth={1.5} />
        )}
        <span className={`text-sm ${isHighFocus ? 'font-medium text-zinc-900' : 'text-zinc-600'}`}>{name}</span>
        {subtitle && <span className="text-xs text-zinc-400">• {subtitle}</span>}
      </div>
      <span className={`text-xs ${config.text} ${config.bg} px-1.5 py-0.5 rounded`}>
        {type === 'project' ? 'Project' : 'Life Area'}
      </span>
    </div>
  );
}

export default function Dashboard() {
  const { projects, lifeAreas, currentPriorities, weeklyReviews, isLoaded } = useData();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-zinc-400">Loading...</div>
      </div>
    );
  }

  // Group items by focus level
  const projectsByFocus = {
    'high focus': projects.filter(p => p.focus_level === 'high focus' && p.status === 'active'),
    'maintain': projects.filter(p => p.focus_level === 'maintain' && p.status === 'active'),
    'low focus': projects.filter(p => p.focus_level === 'low focus' && p.status === 'active'),
    'not now': projects.filter(p => p.focus_level === 'not now' || p.status === 'paused'),
  };

  const areasByFocus = {
    'high focus': lifeAreas.filter(a => a.focus_level === 'high focus'),
    'maintain': lifeAreas.filter(a => a.focus_level === 'maintain'),
    'low focus': lifeAreas.filter(a => a.focus_level === 'low focus'),
    'not now': lifeAreas.filter(a => a.focus_level === 'not now'),
  };

  const lastReview = weeklyReviews[0];

  const formatReviewDate = (dateString) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return 'Unknown';
    }
  };

  // Count totals
  const highFocusCount = projectsByFocus['high focus'].length + areasByFocus['high focus'].length;
  const maintainCount = projectsByFocus['maintain'].length + areasByFocus['maintain'].length;
  const lowFocusCount = projectsByFocus['low focus'].length + areasByFocus['low focus'].length;
  const notNowCount = projectsByFocus['not now'].length + areasByFocus['not now'].length;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-10"
      data-testid="dashboard"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-900">Dashboard</h1>
        <p className="mt-2 text-zinc-500">Your personal command center</p>
      </div>

      {/* ========== SECTION 1: TOP 3 PRIORITIES ========== */}
      <motion.section variants={item}>
        <Card className="border-2 border-zinc-900 shadow-lg bg-zinc-50">
          <CardHeader className="pb-5">
            <CardTitle className="flex items-center gap-3">
              <div className="p-2.5 bg-zinc-900 rounded-xl">
                <Target className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <span className="text-xl font-semibold tracking-tight">Top 3 Priorities This Week</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-6">
            {currentPriorities.length > 0 ? (
              <ul className="space-y-4">
                {currentPriorities.map((priority, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-9 h-9 flex items-center justify-center bg-zinc-900 text-white text-base font-bold rounded-full">
                      {index + 1}
                    </span>
                    <span className="text-lg text-zinc-800 pt-1 leading-relaxed">{priority}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-6">
                <p className="text-zinc-500">No priorities set. Complete a weekly review to set your focus.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.section>

      {/* ========== SECTION 2: THIS WEEK'S FOCUS (CEO View) ========== */}
      <motion.section variants={item}>
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-zinc-900 flex items-center gap-2">
            <Eye className="w-5 h-5 text-zinc-700" strokeWidth={1.5} />
            This Week's Focus
          </h2>
          <p className="text-sm text-zinc-500 mt-1">Where your attention should go</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* High Focus */}
          <Card className="border-2 border-zinc-900 bg-zinc-900 text-white">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Focus className="w-5 h-5" strokeWidth={2} />
                  <span className="font-semibold">High Focus</span>
                </div>
                <span className="text-2xl font-bold">{highFocusCount}</span>
              </div>
              <div className="space-y-2 text-sm">
                {projectsByFocus['high focus'].map(p => (
                  <div key={p.id} className="flex items-center gap-2 text-zinc-300">
                    <Folder className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{p.project_name}</span>
                  </div>
                ))}
                {areasByFocus['high focus'].map(a => (
                  <div key={a.id} className="flex items-center gap-2 text-zinc-300">
                    <Tent className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{a.name}</span>
                  </div>
                ))}
                {highFocusCount === 0 && <p className="text-zinc-500 text-xs">No items</p>}
              </div>
            </CardContent>
          </Card>

          {/* Maintain */}
          <Card className="border border-blue-200 bg-blue-50/50">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-blue-800">
                  <Minus className="w-5 h-5" strokeWidth={2} />
                  <span className="font-semibold">Maintain</span>
                </div>
                <span className="text-2xl font-bold text-blue-800">{maintainCount}</span>
              </div>
              <div className="space-y-2 text-sm">
                {projectsByFocus['maintain'].map(p => (
                  <div key={p.id} className="flex items-center gap-2 text-blue-700">
                    <Folder className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{p.project_name}</span>
                  </div>
                ))}
                {areasByFocus['maintain'].map(a => (
                  <div key={a.id} className="flex items-center gap-2 text-blue-700">
                    <Tent className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{a.name}</span>
                  </div>
                ))}
                {maintainCount === 0 && <p className="text-zinc-400 text-xs">No items</p>}
              </div>
            </CardContent>
          </Card>

          {/* Low Focus */}
          <Card className="border border-zinc-200 bg-zinc-50/50">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-zinc-500">
                  <EyeOff className="w-5 h-5" strokeWidth={2} />
                  <span className="font-semibold">Low Focus</span>
                </div>
                <span className="text-2xl font-bold text-zinc-500">{lowFocusCount}</span>
              </div>
              <div className="space-y-2 text-sm text-zinc-500">
                {projectsByFocus['low focus'].map(p => (
                  <div key={p.id} className="flex items-center gap-2">
                    <Folder className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{p.project_name}</span>
                  </div>
                ))}
                {areasByFocus['low focus'].map(a => (
                  <div key={a.id} className="flex items-center gap-2">
                    <Tent className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{a.name}</span>
                  </div>
                ))}
                {lowFocusCount === 0 && <p className="text-zinc-400 text-xs">No items</p>}
              </div>
            </CardContent>
          </Card>

          {/* Not Now */}
          <Card className="border border-dashed border-zinc-200 bg-white">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-zinc-400">
                  <EyeOff className="w-5 h-5" strokeWidth={2} />
                  <span className="font-semibold">Not Now</span>
                </div>
                <span className="text-2xl font-bold text-zinc-400">{notNowCount}</span>
              </div>
              <div className="space-y-2 text-sm text-zinc-400">
                {projectsByFocus['not now'].map(p => (
                  <div key={p.id} className="flex items-center gap-2">
                    <Folder className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{p.project_name}</span>
                  </div>
                ))}
                {areasByFocus['not now'].map(a => (
                  <div key={a.id} className="flex items-center gap-2">
                    <Tent className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{a.name}</span>
                  </div>
                ))}
                {notNowCount === 0 && <p className="text-zinc-300 text-xs">No items</p>}
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.section>

      {/* ========== SECTION 3: QUICK ANSWERS ========== */}
      <motion.section variants={item}>
        <Card className="border border-zinc-200 bg-zinc-50/30">
          <CardContent className="p-6">
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <h3 className="text-sm font-medium text-zinc-500 mb-2">What deserves my attention now?</h3>
                <div className="space-y-1">
                  {[...projectsByFocus['high focus'], ...areasByFocus['high focus']].slice(0, 3).map((item, i) => (
                    <p key={i} className="text-sm font-medium text-zinc-900">
                      • {item.project_name || item.name}
                    </p>
                  ))}
                  {highFocusCount === 0 && <p className="text-sm text-zinc-400">Nothing marked as high focus</p>}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-zinc-500 mb-2">What only needs maintaining?</h3>
                <div className="space-y-1">
                  {[...projectsByFocus['maintain'], ...areasByFocus['maintain']].slice(0, 3).map((item, i) => (
                    <p key={i} className="text-sm text-zinc-600">
                      • {item.project_name || item.name}
                    </p>
                  ))}
                  {maintainCount === 0 && <p className="text-sm text-zinc-400">Nothing in maintain mode</p>}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-zinc-500 mb-2">What is intentionally not a priority?</h3>
                <div className="space-y-1">
                  {[...projectsByFocus['not now'], ...projectsByFocus['low focus'], ...areasByFocus['not now'], ...areasByFocus['low focus']].slice(0, 3).map((item, i) => (
                    <p key={i} className="text-sm text-zinc-400">
                      • {item.project_name || item.name}
                    </p>
                  ))}
                  {(notNowCount + lowFocusCount) === 0 && <p className="text-sm text-zinc-400">Everything is prioritized</p>}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.section>

      {/* ========== SECTION 4: LAST REVIEW ========== */}
      {lastReview && (
        <motion.section variants={item}>
          <Card className="border border-zinc-200 bg-zinc-50/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 text-sm text-zinc-500">
                <CalendarCheck className="w-4 h-4" strokeWidth={1.5} />
                <span>Last review: {formatReviewDate(lastReview.date)}</span>
              </div>
            </CardContent>
          </Card>
        </motion.section>
      )}
    </motion.div>
  );
}
