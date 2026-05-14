import { ExportData } from "../types";
import { downloadFile } from "../utils/download";

export const exportText = (
  data: ExportData,
  filename = "document.txt"
) => {
  const text = `${data.title || "Untitled"}\n\n${data.content}`;

  downloadFile(text, filename, "text/plain");
};