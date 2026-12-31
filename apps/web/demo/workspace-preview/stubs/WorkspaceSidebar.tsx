import type { ComponentProps } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { Folders, History, Workflow } from "lucide-react";

import { SidebarThreadHeader as ThreadHeader } from "../../../src/components/sidebar/SidebarThreadHeader";
import { SidebarProjectFolderHeader as FolderHeader } from "../../../src/components/sidebar/SidebarProjectFolderHeader";
import { Toggle, ToggleGroup } from "../../../src/components/ui/toggle-group";
import { SidebarMenuButton, useSidebar } from "../../../src/components/ui/sidebar";
import { persistClientSettingsPatch, useClientSettings } from "../../../src/hooks/useSettings";
import { baselineId, isWorkspaceLayout } from "../cip-010/fixtures";

export { SidebarHeaderIconButton } from "../../../src/components/sidebar/SidebarThreadHeader";
export { sidebarFolderRowId } from "../../../src/components/sidebar/SidebarProjectFolderHeader";

export function SidebarThreadHeader(props: ComponentProps<typeof ThreadHeader>) {
  const grouped = useClientSettings((settings) => settings.boringSidebarEnabled);
  if (!isWorkspaceLayout) return <ThreadHeader {...props} />;
  return (
    <>
      <ThreadHeader {...props} hasProjects={false} showNewThreadInProjectHint={false} />
      <div className="mx-1 mt-2">
        <ToggleGroup
          className="w-full"
          aria-label="Thread organization"
          size="sm"
          value={[grouped ? "workspaces" : "recent"]}
          onValueChange={([view]) => {
            if (view)
              void persistClientSettingsPatch({ boringSidebarEnabled: view === "workspaces" }, () =>
                Promise.resolve(),
              );
          }}
        >
          <Toggle className="flex-1" value="workspaces">
            <Folders />
            Workspaces
          </Toggle>
          <Toggle className="flex-1" value="recent">
            <History />
            Recent
          </Toggle>
        </ToggleGroup>
      </div>
    </>
  );
}

export function SidebarProjectFolderHeader(props: ComponentProps<typeof FolderHeader>) {
  const navigate = useNavigate();
  const active = useLocation({ select: (location) => location.pathname === "/" });
  const { setOpenMobile } = useSidebar();
  if (!isWorkspaceLayout || props.group.id !== baselineId) return <FolderHeader {...props} />;
  return (
    <>
      <FolderHeader {...props} />
      {!props.collapsed && (
        <li className="ms-5 list-none">
          <SidebarMenuButton
            isActive={active}
            onClick={() => {
              setOpenMobile(false);
              void navigate({ to: "/" });
            }}
          >
            <Workflow className="size-4 text-indigo-600" /> Workflows
          </SidebarMenuButton>
        </li>
      )}
    </>
  );
}
