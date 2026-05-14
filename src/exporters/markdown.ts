import { ExportData } from "../types";
import { downloadFile } from "../utils/download";

export const exportMarkdown = (
  data: ExportData,
  filename = "document.md"
) => {
  const markdown = `# ${data.title || "Untitled"}\n\n${data.content}`;

  downloadFile(markdown, filename, "text/markdown");
};