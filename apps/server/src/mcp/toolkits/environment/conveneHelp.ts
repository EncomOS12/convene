import { VAULT_REPORTS, VAULT_REPORT_REVIEW } from "@t3tools/shared/vaultReportsCatalog";

export const conveneHelp = {
  webComposer: {
    command: "/reports",
    catalog: "NERC CIP (electric utilities)",
    choices: VAULT_REPORTS.length,
    action:
      "Opens a picker. Selecting a report inserts an editable request without sending it or running a script.",
    templates: "Optional Convene Vault templates or approved project folders",
    review: VAULT_REPORT_REVIEW,
    views: VAULT_REPORTS.filter((report) => report.kind === "general-view").map(
      ({ title, description }) => ({ title, description }),
    ),
  },
};
