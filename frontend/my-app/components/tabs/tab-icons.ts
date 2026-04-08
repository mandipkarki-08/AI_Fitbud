import { Ionicons } from '@expo/vector-icons';

type RouteName = 'dashboard' | 'workout' | 'analytics' | 'profile';

export function getTabIcon(routeName: string, focused: boolean): keyof typeof Ionicons.glyphMap {
  const icons: Record<RouteName, { active: keyof typeof Ionicons.glyphMap; inactive: keyof typeof Ionicons.glyphMap }> =
    {
      dashboard: { active: 'grid', inactive: 'grid-outline' },
      workout: { active: 'barbell', inactive: 'barbell-outline' },
      analytics: { active: 'stats-chart', inactive: 'stats-chart-outline' },
      profile: { active: 'person', inactive: 'person-outline' },
    };

  const key = routeName as RouteName;
  if (!icons[key]) {
    return 'ellipse-outline';
  }

  return focused ? icons[key].active : icons[key].inactive;
}

