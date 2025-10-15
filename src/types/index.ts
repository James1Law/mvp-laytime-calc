/**
 * Core type definitions for the Laytime Calculator
 */

export type EventType =
  | 'NOR_TENDERED'
  | 'NOR_ACCEPTED'
  | 'BERTHED'
  | 'HOSES_CONNECTED'
  | 'LOADING_COMMENCED'
  | 'LOADING_COMPLETED'
  | 'DISCHARGING_COMMENCED'
  | 'DISCHARGING_COMPLETED'
  | 'ALL_FAST'
  | 'CAST_OFF'
  | 'SAILED'
  | 'CUSTOM';

export type ExclusionCategory =
  | 'WEATHER'
  | 'BREAKDOWN'
  | 'WEEKEND'
  | 'HOLIDAY'
  | 'WAITING_FOR_BERTH'
  | 'CUSTOM';

export type CountingRule = 'SHINC' | 'SHEX' | 'CUSTOM';

export type ResultType = 'DEMURRAGE' | 'DESPATCH' | 'ON_TIME';

export interface LaytimeEvent {
  id: string;
  type: EventType;
  timestamp: Date;
  remarks?: string;
  order: number;
}

export interface TimeExclusion {
  id: string;
  startTime: Date;
  endTime: Date;
  reason: string;
  category: ExclusionCategory;
  autoCalculated: boolean;
}

export interface LaytimeTerms {
  allowedLaytime: number; // in hours
  laytimeRate: number; // demurrage/despatch rate per day
  currency: string;
  countingRule: CountingRule;
  customRules?: string;
  excludeWeekends: boolean;
  excludeHolidays: boolean;
  holidays?: Date[];
}

export interface CalculationSummary {
  // Time calculations (all in hours)
  totalElapsedTime: number;
  totalExcludedTime: number;
  netUsedTime: number;
  allowedLaytime: number;
  difference: number; // positive = demurrage, negative = despatch

  // Financial
  resultType: ResultType;
  amount: number;
  currency: string;

  // Metadata
  calculatedAt: Date;
  isValid: boolean;
  validationErrors?: string[];
}

export interface LaytimeCalculation {
  id: string;
  version: string;
  createdAt: Date;
  updatedAt: Date;

  // Voyage Information
  vesselName: string;
  port: string;
  cargoType: string;
  charterer?: string;
  voyageReference?: string;

  // Laytime Terms
  laytimeTerms: LaytimeTerms;

  // Timeline
  events: LaytimeEvent[];
  exclusions: TimeExclusion[];

  // Results (cached)
  summary: CalculationSummary;
}

export interface AppSettings {
  defaultCurrency: string;
  dateFormat: string;
  timeFormat: '12h' | '24h';
  theme: 'light' | 'dark' | 'auto';
  autoSaveInterval: number; // in milliseconds
  maxSavedCalculations: number;
}

export interface ExportOptions {
  format: 'pdf' | 'excel';
  includeTimeline: boolean;
  includeExclusions: boolean;
  includeCalculations: boolean;
  companyName?: string;
  logo?: string;
}
