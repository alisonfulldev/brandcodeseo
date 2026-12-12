import SiteNichoLanding, { siteNichoMetadata } from "@/components/lp/SiteNichoLanding";
import { SITES_NICHO } from "@/lib/sites-nicho";

const nicho = SITES_NICHO["site-para-psicologos"];

export const metadata = siteNichoMetadata(nicho);

export default function Page() {
  return <SiteNichoLanding n={nicho} />;
}
