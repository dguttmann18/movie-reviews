import { HttpErrorResponse } from '@angular/common/http';
import { ProblemDetail } from '../models/problem-detail.model';

export function errorMessage(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) {
    return 'Something went wrong.';
  }

  if (error.status === 0 || [502, 503, 504].includes(error.status)) {
    return 'The server could not be reached.';
  }

  const problem = error.error as Partial<ProblemDetail> | null;
  return problem?.detail ?? problem?.title ?? `Unexpected error (${error.status}).`;
}
