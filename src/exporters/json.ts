import { ExportData } from "../types";
import { downloadFile } from "../utils/download";

export const exportJSON = (
  data: ExportData,
  filename = "document.json"
) => {
  const json = JSON.stringify(data, null, 2);

  downloadFile(json, filename, "application/json");
};