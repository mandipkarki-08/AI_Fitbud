import { InfoCard } from '../../components/ui/info-card';
import { ScreenShell } from '../../components/ui/screen-shell';

export default function WorkoutScreen() {
  return (
    <ScreenShell title="Workout" subtitle="Build routines and track sessions.">
      <InfoCard label="Next Session" value="Upper Body" />
    </ScreenShell>
  );
}
