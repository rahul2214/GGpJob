export type JobseekerPlanType = 'none' | 'basic' | 'premium' | 'talent' | 'pro' | 'free' | 'jobseeker_basic' | 'jobseeker_premium' | 'jobseeker_pro';

export interface PlanLimits {
    appliesPerMonth: number;
    activePendingApplications: number;
    includedCredits: number;
}

export const PLAN_LIMITS: Record<string, PlanLimits> = {
    free: {
        appliesPerMonth: 5,
        activePendingApplications: 2,
        includedCredits: 2
    },
    none: {
        appliesPerMonth: 5,
        activePendingApplications: 2,
        includedCredits: 2
    },
    basic: {
        appliesPerMonth: 10,
        activePendingApplications: 3,
        includedCredits: 4
    },
    jobseeker_basic: {
        appliesPerMonth: 10,
        activePendingApplications: 3,
        includedCredits: 4
    },
    premium: {
        appliesPerMonth: 25,
        activePendingApplications: 5,
        includedCredits: 20
    },
    jobseeker_premium: {
        appliesPerMonth: 25,
        activePendingApplications: 5,
        includedCredits: 20
    },
    pro: {
        appliesPerMonth: 75,
        activePendingApplications: 10,
        includedCredits: 60
    },
    jobseeker_pro: {
        appliesPerMonth: 75,
        activePendingApplications: 10,
        includedCredits: 60
    },
    talent: { // Recruiter plan mapped to pro limits if jobseeker somehow has it
        appliesPerMonth: 75,
        activePendingApplications: 10,
        includedCredits: 60
    }
};

export function getPlanLimits(planType?: JobseekerPlanType | null): PlanLimits {
    const type = (planType || 'free').toLowerCase();
    return PLAN_LIMITS[type] || PLAN_LIMITS['free'];
}
