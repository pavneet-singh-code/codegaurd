import { useAuth } from '../context/AuthContext.jsx';
import { useStats } from '../context/StatsContext.jsx';
import { LoadState } from '../components/ui.jsx';
import ProfessorOverview from './ProfessorOverview.jsx';
import StudentOverview from './StudentOverview.jsx';

export default function Dashboard() {
  const { user } = useAuth();

  const { stats, error } = useStats();

  if (!stats) return <LoadState error={error} />;

  return user.role === 'PROFESSOR' ? <ProfessorOverview stats={stats} user={user} /> : <StudentOverview stats={stats} user={user} />;
  
}
