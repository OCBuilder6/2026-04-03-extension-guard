import { NextRequest, NextResponse } from "next/server";

// Known extension database with real examples
const KNOWN_EXTENSIONS: Record<string, {
  name: string;
  publisher: string;
  users: string;
  version: string;
  permissions: string[];
  riskFactors: string[];
  riskLevel: "low" | "medium" | "high" | "critical";
  verdict: string;
}> = {
  "grammarly": {
    name: "Grammarly",
    publisher: "Grammarly Inc.",
    users: "10M+",
    version: "14.1148.0",
    permissions: ["Read and change all your data on websites you visit", "Display notifications"],
    riskFactors: ["Full page read access on all sites", "Can see passwords and sensitive forms", "Sends text to cloud servers"],
    riskLevel: "medium",
    verdict: "Grammarly reads all text typed in any webpage, including passwords if misused. Approved for low-sensitivity roles; restrict on finance/legal systems."
  },
  "honey": {
    name: "Honey",
    publisher: "PayPal",
    users: "17M+",
    version: "18.0.1",
    permissions: ["Read and change all your data on websites you visit", "Access browsing history", "Access tabs"],
    riskFactors: ["Full page access on all sites", "Browsing history access", "Can modify page content", "Shares shopping data with PayPal"],
    riskLevel: "high",
    verdict: "Honey has full read/write access to all web pages and reads browsing history. Poses data exfiltration risk for corporate browsing. Recommend blocking."
  },
  "momentum": {
    name: "Momentum",
    publisher: "Momentum Dash",
    users: "3M+",
    version: "2.10.9",
    permissions: ["Access tabs", "Replace new tab page"],
    riskFactors: ["New tab replacement"],
    riskLevel: "low",
    verdict: "Momentum has minimal permissions — only tab access and new tab replacement. No data exfiltration risk. Safe to allow."
  },
  "lastpass": {
    name: "LastPass",
    publisher: "LogMeIn",
    users: "10M+",
    version: "4.123.0",
    permissions: ["Read and change all your data", "Access clipboard", "Access tabs", "Access browsing history"],
    riskFactors: ["Full page access", "Clipboard access (reads copied passwords)", "Browsing history", "History of major data breaches (2022)"],
    riskLevel: "critical",
    verdict: "LastPass suffered a major breach in 2022. It has full page access and clipboard access. Consider migrating to a more secure password manager and restricting this extension."
  },
  "ublock": {
    name: "uBlock Origin",
    publisher: "Raymond Hill",
    users: "40M+",
    version: "1.58.0",
    permissions: ["Read and change all your data", "Access browsing history"],
    riskFactors: ["Full page access (required for ad blocking)", "Open-source with community audit"],
    riskLevel: "low",
    verdict: "uBlock Origin requires broad permissions for ad blocking but is open-source and extensively audited. Generally trusted by the security community. Low risk."
  },
  "react devtools": {
    name: "React Developer Tools",
    publisher: "Facebook (Meta)",
    users: "5M+",
    version: "5.3.1",
    permissions: ["Read and change all your data"],
    riskFactors: ["Full page access", "Developer tool — not for non-dev machines"],
    riskLevel: "medium",
    verdict: "React DevTools has full page access but is a trusted Meta product. Should only be on developer machines — flag installs on non-engineering employee devices."
  },
  "metamask": {
    name: "MetaMask",
    publisher: "MetaMask",
    users: "30M+",
    version: "11.9.5",
    permissions: ["Read and change all your data", "Access all websites", "Manage apps and extensions"],
    riskFactors: ["Full page access", "Manages financial assets (crypto wallets)", "Extension management access", "Phishing target"],
    riskLevel: "critical",
    verdict: "MetaMask manages cryptocurrency wallets and has full page access. Extremely high phishing target. Should be blocked on all corporate devices to prevent supply-chain wallet attacks."
  },
  "vidiq": {
    name: "vidIQ",
    publisher: "vidIQ Inc.",
    users: "5M+",
    version: "3.11.0",
    permissions: ["Read and change all your data on youtube.com", "Access tabs"],
    riskFactors: ["YouTube-scoped access", "Tab access"],
    riskLevel: "low",
    verdict: "vidIQ is scoped to YouTube only. Low risk for most organizations, though it does read YouTube activity. Generally safe to allow."
  },
};

// Risk scoring based on permissions
function analyzePermissions(name: string) {
  const nameLower = name.toLowerCase().trim();

  // Check against known extensions
  for (const [key, data] of Object.entries(KNOWN_EXTENSIONS)) {
    if (nameLower.includes(key) || key.includes(nameLower)) {
      return data;
    }
  }

  // Generic analysis for unknown extensions
  const highRiskKeywords = ["password", "keylog", "screen", "clipboard", "banking", "wallet", "credential"];
  const mediumRiskKeywords = ["analytics", "track", "monitor", "record", "capture", "inject"];

  const isHighRisk = highRiskKeywords.some(k => nameLower.includes(k));
  const isMediumRisk = mediumRiskKeywords.some(k => nameLower.includes(k));

  if (isHighRisk) {
    return {
      name: name,
      publisher: "Unknown",
      users: "Unknown",
      version: "Unknown",
      permissions: ["Read and change all your data on websites you visit"],
      riskFactors: ["Name suggests sensitive data access", "Unknown publisher", "No user review data available"],
      riskLevel: "high" as const,
      verdict: `"${name}" appears to handle sensitive data based on its name. No verified publisher found. Treat as high risk until manually reviewed.`
    };
  }

  if (isMediumRisk) {
    return {
      name: name,
      publisher: "Unknown",
      users: "Unknown",
      version: "Unknown",
      permissions: ["Access browsing history", "Access tabs"],
      riskFactors: ["Behavior tracking indicated by name", "Publisher reputation unknown"],
      riskLevel: "medium" as const,
      verdict: `"${name}" may track user behavior based on its name. Publisher information not available. Review permissions before approving.`
    };
  }

  return {
    name: name,
    publisher: "Unknown",
    users: "Unknown",
    version: "Unknown",
    permissions: ["Tab access"],
    riskFactors: ["Publisher identity unverified", "No reputation data available"],
    riskLevel: "low" as const,
    verdict: `"${name}" could not be found in our database. It appears to be a niche or private extension. Manually verify the publisher and permissions before deploying to managed devices.`
  };
}

const RISK_SCORES: Record<string, number> = {
  low: 18,
  medium: 45,
  high: 72,
  critical: 91,
};

const RISK_LABELS: Record<string, string> = {
  low: "Low Risk",
  medium: "Medium Risk",
  high: "High Risk",
  critical: "Critical Risk",
};

const RISK_COLORS: Record<string, string> = {
  low: "green",
  medium: "amber",
  high: "orange",
  critical: "red",
};

const RISK_ACTIONS: Record<string, string> = {
  low: "Approve for all users",
  medium: "Review and restrict to specific roles",
  high: "Block or require explicit approval",
  critical: "Block immediately — escalate to security team",
};

export async function POST(req: NextRequest) {
  try {
    const { extensionName } = await req.json();

    if (!extensionName || typeof extensionName !== "string") {
      return NextResponse.json({ error: "Extension name required" }, { status: 400 });
    }

    const result = analyzePermissions(extensionName);
    const score = RISK_SCORES[result.riskLevel];

    return NextResponse.json({
      name: result.name,
      publisher: result.publisher,
      users: result.users,
      version: result.version,
      permissions: result.permissions,
      riskFactors: result.riskFactors,
      riskLevel: result.riskLevel,
      riskLabel: RISK_LABELS[result.riskLevel],
      riskColor: RISK_COLORS[result.riskLevel],
      riskScore: score,
      verdict: result.verdict,
      recommendedAction: RISK_ACTIONS[result.riskLevel],
    });
  } catch {
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
