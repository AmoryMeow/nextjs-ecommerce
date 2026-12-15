import type { CSSProperties } from "react";

// Email clients ignore <style> blocks and CSS files unevenly (Gmail, Outlook),
// so emails use inline styles only. Sizes are in px, colors are hex.

export const body: CSSProperties = {
  margin: 0,
  padding: "32px 0",
  backgroundColor: "#f4f4f5",
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  color: "#171717",
};

export const container: CSSProperties = {
  maxWidth: "560px",
  margin: "0 auto",
  padding: "32px",
  borderRadius: "12px",
  backgroundColor: "#ffffff",
};

export const logo: CSSProperties = {
  margin: "0 0 24px",
  fontSize: "20px",
  fontWeight: 600,
};

export const heading: CSSProperties = {
  margin: "0 0 12px",
  fontSize: "24px",
  fontWeight: 600,
  lineHeight: 1.3,
};

export const text: CSSProperties = {
  margin: "0 0 16px",
  fontSize: "16px",
  lineHeight: 1.5,
};

export const sectionTitle: CSSProperties = {
  margin: "24px 0 8px",
  fontSize: "14px",
  fontWeight: 600,
  color: "#52525b",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

export const itemName: CSSProperties = {
  margin: "4px 0",
  fontSize: "15px",
  lineHeight: 1.5,
};

export const itemPrice: CSSProperties = {
  ...itemName,
  textAlign: "right",
  whiteSpace: "nowrap",
};

export const hr: CSSProperties = {
  margin: "16px 0",
  borderColor: "#e4e4e7",
};

export const total: CSSProperties = {
  margin: 0,
  fontSize: "16px",
  fontWeight: 600,
};

export const totalPrice: CSSProperties = {
  ...total,
  textAlign: "right",
};

export const address: CSSProperties = {
  margin: 0,
  fontSize: "15px",
  lineHeight: 1.6,
};

export const tracking: CSSProperties = {
  margin: 0,
  fontFamily: "'SF Mono', Menlo, Consolas, monospace",
  fontSize: "18px",
  fontWeight: 600,
  letterSpacing: "1px",
};

export const button: CSSProperties = {
  display: "inline-block",
  padding: "12px 24px",
  borderRadius: "999px",
  backgroundColor: "#171717",
  color: "#ffffff",
  fontSize: "15px",
  fontWeight: 500,
  textDecoration: "none",
};

export const footer: CSSProperties = {
  margin: "32px 0 0",
  fontSize: "13px",
  lineHeight: 1.5,
  color: "#71717a",
};
