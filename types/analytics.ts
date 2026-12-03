export type AnalyticsDatePreset = "30d" | "90d" | "365d" | "all" | "custom";

export type AnalyticsDateRange = {
  preset: AnalyticsDatePreset;
  from: string;
  to: string;
};

export type AnalyticsApplicationRef = {
  id: string;
  position: string;
  companyName: string;
  currentStatus: string;
  href: string;
};

export type AnalyticsRateMetric = {
  key: string;
  label: string;
  definition: string;
  rate: number | null;
  numerator: number;
  denominator: number;
  minSampleSize: number;
  insufficientData: boolean;
  applicationIds: string[];
};

export type AnalyticsDurationMetric = {
  key: string;
  label: string;
  definition: string;
  averageDays: number | null;
  sampleSize: number;
  minSampleSize: number;
  insufficientData: boolean;
  applicationIds: string[];
};

export type AnalyticsTimeSeriesPoint = {
  dateKey: string;
  label: string;
  count: number;
  applicationIds: string[];
};

export type AnalyticsSourceBreakdown = {
  source: string;
  label: string;
  count: number;
  responseRate: number | null;
  responseNumerator: number;
  responseDenominator: number;
  insufficientData: boolean;
  applicationIds: string[];
  respondedApplicationIds: string[];
};

export type AnalyticsRejectionStage = {
  key: string;
  label: string;
  description: string;
  count: number;
  applicationIds: string[];
};

export type AnalyticsRoleWorkplaceRow = {
  role: string;
  workplaceKey: string;
  workplaceLabel: string;
  count: number;
  applicationIds: string[];
};

export type AnalyticsFunnelRates = {
  applicationToResponse: AnalyticsRateMetric;
  responseToInterview: AnalyticsRateMetric;
  interviewToOffer: AnalyticsRateMetric;
};

export type AnalyticsDurationMetrics = {
  averageResponseTime: AnalyticsDurationMetric;
  averageHiringProcess: AnalyticsDurationMetric;
};

export type AnalyticsOutcomeRates = {
  winRate: AnalyticsRateMetric;
  ghostRate: AnalyticsRateMetric;
  withdrawRate: AnalyticsRateMetric;
  offerAcceptanceRate: AnalyticsRateMetric;
};

export type AnalyticsStatusBucket = {
  status: string;
  label: string;
  count: number;
  applicationIds: string[];
};

export type AnalyticsConversionBreakdown = {
  key: string;
  label: string;
  count: number;
  responseRate: number | null;
  responseNumerator: number;
  responseDenominator: number;
  interviewRate: number | null;
  interviewNumerator: number;
  interviewDenominator: number;
  insufficientData: boolean;
  applicationIds: string[];
  respondedApplicationIds: string[];
  interviewedApplicationIds: string[];
};

export type AnalyticsInterviewStageBreakdown = {
  key: string;
  label: string;
  count: number;
  passRate: number | null;
  passNumerator: number;
  passDenominator: number;
  insufficientData: boolean;
  applicationIds: string[];
  passedApplicationIds: string[];
};

export type AnalyticsInterviewFormatBreakdown = {
  key: string;
  label: string;
  count: number;
  applicationIds: string[];
};

export type AnalyticsInterviewMetrics = {
  timeToFirstInterview: AnalyticsDurationMetric;
  overallPassRate: AnalyticsRateMetric;
  byStageType: AnalyticsInterviewStageBreakdown[];
  byFormat: AnalyticsInterviewFormatBreakdown[];
};

export type AnalyticsRateDelta = {
  key: string;
  label: string;
  currentRate: number | null;
  previousRate: number | null;
  /** Absolute rate delta in percentage points (current - previous), null if either side insufficient. */
  deltaPoints: number | null;
  currentInsufficient: boolean;
  previousInsufficient: boolean;
};

export type AnalyticsPeriodComparison = {
  available: boolean;
  previousFrom: string;
  previousTo: string;
  previousTotal: number;
  deltas: AnalyticsRateDelta[];
};

export type AnalyticsData = {
  dateRange: AnalyticsDateRange;
  hasApplications: boolean;
  hasFilteredApplications: boolean;
  totalInRange: number;
  funnelRates: AnalyticsFunnelRates;
  durations: AnalyticsDurationMetrics;
  outcomeRates: AnalyticsOutcomeRates;
  statusDistribution: AnalyticsStatusBucket[];
  applicationsOverTime: AnalyticsTimeSeriesPoint[];
  applicationsBySource: AnalyticsSourceBreakdown[];
  rejectionsByStage: AnalyticsRejectionStage[];
  applicationsByRoleWorkplace: AnalyticsRoleWorkplaceRow[];
  applicationsByWorkplace: AnalyticsConversionBreakdown[];
  applicationsByEmployment: AnalyticsConversionBreakdown[];
  applicationsByCompany: AnalyticsConversionBreakdown[];
  interviewMetrics: AnalyticsInterviewMetrics;
  periodComparison: AnalyticsPeriodComparison;
  applicationIndex: Record<string, AnalyticsApplicationRef>;
};
