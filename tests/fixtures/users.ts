/**
 * saucedemo.com ships a fixed set of demo accounts, each engineered to exercise
 * a different failure mode of the app under test. Centralizing them here means
 * a test that wants "the account that is locked out" doesn't need to know the
 * literal string — same reasoning as pulling creds from a config layer instead
 * of inlining them, just with public, non-secret demo data.
 */
export const PASSWORD = "secret_sauce";

export const USERS = {
  standard: "standard_user",
  lockedOut: "locked_out_user",
  problem: "problem_user",
  performanceGlitch: "performance_glitch_user",
  error: "error_user",
  visual: "visual_user",
} as const;

export type UserKey = keyof typeof USERS;
