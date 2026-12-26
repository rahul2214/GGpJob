"use client";

import { HeroSection } from './HeroSection';
import { LogoCloudSection } from './LogoCloudSection';
import { ComparisonSection } from './ComparisonSection';
import { ChatWidget } from './ChatWidget';
import { RoleTabs } from './RoleTabs';
import { CommunitiesSection } from './CommunitiesSection';
import { JobsGrid } from './JobsGrid';
import { ReviewsSection } from './ReviewsSection';
import { LatestArticlesSection } from './LatestArticlesSection';
import { FaqSection } from './FaqSection';
import { CtaSection } from './CtaSection';

const JobPortalHome = () => {
    return (
        <div id="job-portal-page" className="overflow-hidden font-sans bg-white dark:bg-slate-950 min-h-screen text-slate-900 dark:text-white selection:bg-blue-700/20 selection:text-slate-900 dark:selection:text-white transition-colors duration-300">
            {/* pt-[70px] offsets the fixed navbar height */}
            <div>
                <HeroSection />
                <LogoCloudSection />
                <ComparisonSection />
                <ChatWidget />
                <RoleTabs />
                <CommunitiesSection />
                <JobsGrid />
                <ReviewsSection />
                <LatestArticlesSection />
                <FaqSection />
                <CtaSection />
            </div>
        </div>
    );
};

export default JobPortalHome;
