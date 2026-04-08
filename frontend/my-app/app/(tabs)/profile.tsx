import { InfoCard } from '../../components/ui/info-card';
import { ScreenShell } from '../../components/ui/screen-shell';

export default function ProfileScreen() {
  return (
    <ScreenShell title="Profile" subtitle="Manage your account and preferences.">
      <InfoCard label="Current Plan" value="Beginner Phase" />
    </ScreenShell>
  );
}
