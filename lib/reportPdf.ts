import { jsPDF } from "jspdf";

export function createReportPdf() {
  // Losslessly compress the raster page; preserve the original report pixels.
  return new jsPDF({ unit: "mm", format: "a4", compress: true });
}
