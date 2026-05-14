import { ExportData } from "../types";
import { downloadFile } from "../utils/download";

export const exportHTML = (
  data: ExportData,
  filename = "document.html"
) => {
  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <title>${data.title || "Document"}</title>
  </head>
  <body>
    <h1>${data.title || "Untitled"}</h1>
    <p>${data.content}</p>
  </body>
  </html>
  `;

  downloadFile(html, filename, "text/html");
};