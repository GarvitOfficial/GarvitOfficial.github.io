import { LandingPageFrame, type LandingPageProps } from "./LandingPageFrame";
export { LandingPageFrame, applyBackgroundPresentation } from "./LandingPageFrame";
export type { LandingPageFrameProps, LandingPageProps } from "./LandingPageFrame";

export function SublevelStudioLandingPage(props: LandingPageProps) {
  return <LandingPageFrame {...props} title="Garvit Bhardwaj — GMT | AI Engineer & Offensive Security / OSINT / DFIR" sourceUrl={`${import.meta.env.BASE_URL}landing-pages/sublevel-studio.html`} />;
}
