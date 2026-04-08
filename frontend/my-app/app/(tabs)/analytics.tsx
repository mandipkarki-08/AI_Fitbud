import { InfoCard } from '../../components/ui/info-card';
import { ScreenShell } from '../../components/ui/screen-shell';

export default function AnalyticsScreen() {
  return (
    <ScreenShell title="Analytics" subtitle="See trends and performance insights.">
      <InfoCard label="Weekly Consistency" value="5 / 7" />
    </ScreenShell>
  );
}
