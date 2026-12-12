
import { NativeTabs } from 'expo-router/native-tabs';

export default function AppTabs() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Accueil</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="activites">
        <NativeTabs.Trigger.Label>Activités</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="calendar" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="infos">
        <NativeTabs.Trigger.Label>Infos</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="info.circle" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
