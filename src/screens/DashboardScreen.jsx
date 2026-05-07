import StatCard from '../components/ui/StatCard';
import DashboardPageHeader from './dashboard/DashboardPageHeader';
import PendingApprovals from './dashboard/PendingApprovals';
import ActivityFeed from './dashboard/ActivityFeed';
import RevenueChart from './dashboard/RevenueChart';
import BurnVsPlan from './dashboard/BurnVsPlan';
import QuickStats from './dashboard/QuickStats';
import UtilisationTable from './dashboard/UtilisationTable';
import HolidaysStrip from './dashboard/HolidaysStrip';
import { STAT_CARDS } from '../data/dashboard';

const DashboardScreen = () => (
  <div>
    <DashboardPageHeader />

    <div className="grid grid-cols-4 gap-6 mb-8">
      {STAT_CARDS.map((c) => <StatCard key={c.key} card={c} />)}
    </div>

    <div className="grid grid-cols-[1fr_360px] gap-6 mb-8">
      <PendingApprovals />
      <ActivityFeed />
    </div>

    <div className="grid grid-cols-[1fr_360px] gap-6 mb-8">
      <RevenueChart />
      <BurnVsPlan />
    </div>

    <div className="mb-8">
      <QuickStats />
    </div>
    <div className="mb-8">
      <UtilisationTable />
    </div>
    <div className="mb-12">
      <HolidaysStrip />
    </div>

    <div className="pt-8 border-t border-hairline flex items-center justify-between text-[13px] text-slate-muted">
      <div className="font-mono">Emroll · v2.6.1 · Code Theorem</div>
      <div className="flex items-center gap-5">
        <a href="#" className="hover:text-near">Help</a>
        <a href="#" className="hover:text-near">Changelog</a>
        <a href="#" className="hover:text-near">Status</a>
      </div>
    </div>
  </div>
);

export default DashboardScreen;
