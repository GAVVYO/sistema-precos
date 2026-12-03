import type { Metadata } from "next";
import { ModuleGuard } from "@/components/layout/app-shell";
import { SettingsRoute } from "@/features/settings/settings-window";

export const metadata: Metadata = { title: "Configurações" };

export default function Page() {
  return (
    <ModuleGuard module="settings">
      <SettingsRoute />
    </ModuleGuard>
  );
}
