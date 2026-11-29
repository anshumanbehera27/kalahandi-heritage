"use client";

import {
  Document,
  Page,
  View,
  Text,
  Image as PdfImage,
  StyleSheet,
} from "@react-pdf/renderer";
import type { DiningTable } from "@/data/tables";
import { QR_BRAND } from "@/lib/qrConfig";
import { RESTAURANT } from "@/data/restaurant";

export interface TableQrEntry {
  table: DiningTable;
  url: string;
  qrDataUrl: string;
}

// 90 × 140 mm card. We lay cards out two-across, three-down on A4 (210 × 297 mm).
// Each A4 page holds 6 cards. 15 tables → 3 pages.
const MM = (n: number) => (n / 25.4) * 72;

const CARD_W = MM(90);
const CARD_H = MM(140);
const PAGE_PAD_X = MM((210 - 90 * 2) / 3); // 10 mm margin triples
const PAGE_PAD_Y = MM((297 - 140 * 2) / 3); // 17mm… approx, visually padded

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#ffffff",
    paddingVertical: PAGE_PAD_Y,
    paddingHorizontal: PAGE_PAD_X,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: PAGE_PAD_X,
  },
  card: {
    width: CARD_W,
    height: CARD_H,
    backgroundColor: QR_BRAND.bg,
    borderRadius: 4,
    position: "relative",
    overflow: "hidden",
  },
  innerFrame: {
    position: "absolute",
    top: MM(3),
    left: MM(3),
    right: MM(3),
    bottom: MM(3),
    borderRadius: 2,
    borderWidth: 0.6,
    borderColor: "#d8b478",
  },
  content: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: MM(8),
    paddingHorizontal: MM(6),
  },
  eyebrow: {
    fontSize: 7,
    letterSpacing: 3,
    color: "#665032",
  },
  brand: {
    fontSize: 12,
    marginTop: 2,
    textAlign: "center",
    color: QR_BRAND.fg,
  },
  tagline: {
    marginTop: 2,
    fontSize: 7,
    fontStyle: "italic",
    color: "#665032",
  },
  qrBox: {
    position: "relative",
    width: MM(58),
    height: MM(58),
    alignItems: "center",
    justifyContent: "center",
  },
  qrImage: {
    width: MM(58),
    height: MM(58),
  },
  logoOverlay: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: MM(58 * 0.2),
    height: MM(58 * 0.2),
    marginLeft: MM(-58 * 0.1),
    marginTop: MM(-58 * 0.1),
    backgroundColor: QR_BRAND.bg,
    borderRadius: 1,
    padding: 1,
  },
  logoImg: {
    width: "100%",
    height: "100%",
  },
  tableLabel: {
    fontSize: 20,
    letterSpacing: 2,
    color: QR_BRAND.fg,
  },
  callToAction: {
    marginTop: 2,
    fontSize: 7,
    letterSpacing: 3,
    color: "#665032",
  },
  footerRow: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    width: "100%",
  },
  hairline: {
    flex: 1,
    height: 0.5,
    backgroundColor: "rgba(102,80,50,0.5)",
  },
  footerText: {
    fontSize: 7,
    letterSpacing: 3,
    color: "#665032",
  },
});

export function TableCardsPdfDoc({
  entries,
  logoDataUrl,
  footerText = "DEMO EXPERIENCE",
}: {
  entries: TableQrEntry[];
  logoDataUrl: string;
  footerText?: string;
}) {
  // Chunk into pages of 6
  const pages: TableQrEntry[][] = [];
  for (let i = 0; i < entries.length; i += 6) {
    pages.push(entries.slice(i, i + 6));
  }

  return (
    <Document title="Kalahandi Heritage · Table QR Cards">
      {pages.map((pageEntries, idx) => (
        <Page key={idx} size="A4" style={styles.page}>
          {pageEntries.map((e) => (
            <PdfCard
              key={e.table.id}
              entry={e}
              logoDataUrl={logoDataUrl}
              footerText={footerText}
            />
          ))}
        </Page>
      ))}
    </Document>
  );
}

function PdfCard({
  entry,
  logoDataUrl,
  footerText,
}: {
  entry: TableQrEntry;
  logoDataUrl: string;
  footerText: string;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.innerFrame} />
      <View style={styles.content}>
        <View style={{ alignItems: "center" }}>
          <Text style={styles.eyebrow}>EST. 2026</Text>
          <Text style={styles.brand}>{RESTAURANT.name.toUpperCase()}</Text>
          <Text style={styles.tagline}>— Dining with a Story —</Text>
        </View>

        <View style={styles.qrBox}>
          <PdfImage src={entry.qrDataUrl} style={styles.qrImage} />
          <View style={styles.logoOverlay}>
            <PdfImage src={logoDataUrl} style={styles.logoImg} />
          </View>
        </View>

        <View style={{ alignItems: "center", width: "100%" }}>
          <Text style={styles.tableLabel}>TABLE {entry.table.id}</Text>
          <Text style={styles.callToAction}>SCAN · EXPLORE · ORDER</Text>
          <View style={styles.footerRow}>
            <View style={styles.hairline} />
            <Text style={styles.footerText}>{footerText}</Text>
            <View style={styles.hairline} />
          </View>
        </View>
      </View>
    </View>
  );
}
