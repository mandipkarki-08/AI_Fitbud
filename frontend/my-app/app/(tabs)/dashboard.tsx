import { InfoCard } from '../../components/ui/info-card';
import { ScreenShell } from '../../components/ui/screen-shell';

export default function DashboardScreen() {
  return (
    <ScreenShell title="Dashboard" subtitle="Your daily overview at a glance.">
      <InfoCard label="Today Progress" value="68%" />
    </ScreenShell>
  );
}
