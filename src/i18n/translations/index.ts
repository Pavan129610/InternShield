import { COMMON_HI } from './common';
import { PUBLIC_AND_AUTH_HI } from './publicAndAuth';
import { STUDENT_HI } from './student';
import { RECRUITER_AND_PLACEMENT_HI } from './recruiterAndPlacement';
import { ADMIN_HI } from './admin';
import { SERVICES_HI } from './services';

export const HI_TRANSLATIONS: Record<string, string> = {
  ...SERVICES_HI,
  ...COMMON_HI,
  ...PUBLIC_AND_AUTH_HI,
  ...STUDENT_HI,
  ...RECRUITER_AND_PLACEMENT_HI,
  ...ADMIN_HI,
};
