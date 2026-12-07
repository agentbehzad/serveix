/**
 * Serveix shim — replaces Cal.diy-internal imports used by the vendored
 * slots / date-ranges modules with minimal local equivalents.
 * (Not part of upstream; see ../SOURCE.md)
 */
import type { Dayjs } from "./dayjs";

// Upstream: @calcom/prisma/client `Availability` model (only the used fields).
export type Availability = {
  date: Date | null;
  startTime: Date;
  endTime: Date;
  days: number[];
};

// Upstream: @calcom/features/availability/lib/getUserAvailability
export interface IFromUser {
  id: number;
  displayName: string | null;
}
export interface IToUser {
  id: number;
  username: string | null;
  displayName: string | null;
}
export interface IOutOfOfficeData {
  [key: string]: {
    fromUser: IFromUser | null;
    toUser?: IToUser | null;
    reason?: string | null;
    emoji?: string | null;
    notes?: string | null;
    showNotePublicly?: boolean;
  };
}

// Upstream: @calcom/lib/dayjs getTimeZone
export const getTimeZone = (date: Dayjs): string => (date as any).$x.$timezone;

// Upstream: @calcom/lib/sentryWrapper (Sentry reporting) — no-op here.
export const withReporting = <T extends (...args: any[]) => any>(fn: T, _name: string): T => fn;
