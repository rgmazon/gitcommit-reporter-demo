export type ReviewStatus = 'For Review' | 'Reviewed' | 'Pending' | 'Failed';

export const REVIEW_STATUSES: ReviewStatus[] = ['For Review', 'Reviewed', 'Pending', 'Failed'];

/** One spreadsheet row, normalized. Missing text fields are '' and an unparseable timestamp is ''. */
export interface CommitReport {
  id: string;
  timestamp: string; // ISO 8601
  developer: string;
  repository: string;
  branch: string;
  commitHash: string;
  commitMessage: string;
  commitUrl: string;
  aiSummary: string;
  category: string;
  reviewSuggestions: string;
  reviewStatus: ReviewStatus;
  processingStatus: string;
}
