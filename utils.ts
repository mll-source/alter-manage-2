import { APP_MAPPING } from './constants';

export interface ParsedResult {
  appName: string | null;
  appId: string | null;
  fromTimeStr: string | null;
  toTimeStr: string | null;
  fromTs: number | null;
  toTs: number | null;
  error?: string;
}

/**
 * Parses a date string in format "YYYY-MM-DD HH:mm:ss" strictly as UTC.
 * Example: "2025-12-15 01:22:49" -> timestamp
 */
export const parseUtcDate = (dateStr: string): number => {
  // Replace space with T and append Z to force UTC parsing
  const isoStr = dateStr.replace(' ', 'T') + 'Z';
  const date = new Date(isoStr);
  return date.getTime();
};

export const parseAlertLog = (text: string): ParsedResult => {
  const result: ParsedResult = {
    appName: null,
    appId: null,
    fromTimeStr: null,
    toTimeStr: null,
    fromTs: null,
    toTs: null,
  };

  // Regex patterns based on user input example
  const nameRegex = /告警名称:\s*([^\n\r]+)/;
  const timeRegex = /告警时间:\s*(\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:\d{2})/;
  const recoverRegex = /恢复时间:\s*(\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:\d{2})/;

  // 1. Extract App Name
  const nameMatch = text.match(nameRegex);
  if (nameMatch && nameMatch[1]) {
    const rawNameLine = nameMatch[1].trim();
    
    // Find the longest matching key in APP_MAPPING that is contained in the log line
    // We sort by length descending to ensure "cloudyee-onlord-customer-2" is matched 
    // before "cloudyee-onlord-customer"
    const sortedKeys = Object.keys(APP_MAPPING).sort((a, b) => b.length - a.length);
    
    const matchedKey = sortedKeys.find(key => rawNameLine.includes(key));
    
    if (matchedKey) {
      result.appName = matchedKey;
      result.appId = APP_MAPPING[matchedKey];
    } else {
      result.error = "Found '告警名称' but could not map it to a known App ID.";
    }
  } else {
    result.error = "Could not find '告警名称' in the text.";
  }

  // 2. Extract and Parse Times
  const timeMatch = text.match(timeRegex);
  if (timeMatch && timeMatch[1]) {
    result.fromTimeStr = timeMatch[1];
    result.fromTs = parseUtcDate(result.fromTimeStr);
  }

  const recoverMatch = text.match(recoverRegex);
  if (recoverMatch && recoverMatch[1]) {
    result.toTimeStr = recoverMatch[1];
    result.toTs = parseUtcDate(result.toTimeStr);
  }

  return result;
};

export const generateArmsUrl = (
  appId: string, 
  fromTs: number, 
  toTs: number, 
  sideFilters: any[]
): string => {
  const baseUrl = "https://armsnext.console.aliyun.com/tracing#/tracing/cn-shenzhen";
  const params = new URLSearchParams();
  
  params.append("appId", appId);
  params.append("tab", "scene-exception");
  params.append("source", "TRACE");
  params.append("from", fromTs.toString());
  params.append("to", toTs.toString());
  params.append("language", "java");
  params.append("refresh", "off");
  params.append("sideFilters", JSON.stringify(sideFilters));

  return `${baseUrl}?${params.toString()}`;
};