import { createFileRoute } from "@tanstack/react-router";
import { subPageSeo } from "@/lib/seo";

import { PageHeader, PageSection, SiteLayout } from "@/components/wc/site-layout";

const TITLE = "Privacy Policy: Earthclock.fyi";
const DESCRIPTION =
  "How Earthclock.fyi handles cookies, analytics, advertising, and your personal information when you use our time zone tools.";

export const Route = createFileRoute("/privacy")({
  head: () => {
    const seo = subPageSeo("/privacy", "Privacy Policy", DESCRIPTION, "Article");
    return {
      meta: [
        ...seo.meta,
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: seo.links,
      scripts: seo.scripts,
    };
  },
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Legal" title="Privacy Policy" description={DESCRIPTION} />
      <div className="mt-10 space-y-2 text-xs text-muted-foreground">
        <p>Policy history: September 24, 2026; previously updated October 20, 2026.</p>
        <p>Revised policy: pending final approval. Revised publication and effective dates: pending final approval.</p>
      </div>

      <div className="mt-12 space-y-12 [&_a]:break-words [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4">
        <PageSection id="intro" title="Overview">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>Earthclock.fyi provides free world clocks, time zone conversion, daylight saving information, and sunrise and sunset estimates. This policy explains how information is processed when you visit the site or contact us. Simply visiting or continuing to use the site does not constitute consent to optional collection or processing.</p>
            <p>We use information to deliver and secure the website, respond to correspondence, resolve privacy requests, and meet applicable legal obligations. Where consent is required, it must be obtained separately for the relevant purpose.</p>
          </div>
        </PageSection>

        <PageSection id="personal-information" title="Time tools and personal information">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>You do not need an account to use the time tools. City searches, selected time zones, and dates and times entered into the converter are processed locally in your browser. The tools use built in city data and browser time zone capabilities, not an external location or time calculation service. Your browser supplies your local time zone; the site does not request your precise geolocation.</p>
            <p>The current tools do not submit these inputs through a form or save your selected city between visits or refreshes. There is no account registration, newsletter signup, or general contact form. Hosting providers still receive technical information when you load pages, as described below.</p>
            <p>Email links open your own email application. Clicking a link does not itself submit a message through the website. If you send an email, we receive your address, message, attachments, and any other information you include. Please send only information reasonably necessary for your inquiry and avoid sensitive information unless needed for a specific request.</p>
          </div>
        </PageSection>

        <PageSection id="cookies" title="Cookies and browser storage">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>The current time tools do not set preference or advertising cookies or store preferences in localStorage, sessionStorage, IndexedDB, or similar persistent browser storage. There is currently no cookie consent banner or active advertising script in the application.</p>
            <p>On the Lovable hosted version, our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days. This is a hosting cookie, not an analytics cookie. No cookie was observed in the checked responses from earthclock.fyi, which is delivered through Cloudflare; this observation does not establish that infrastructure cookies can never be used.</p>
          </div>
        </PageSection>

        <PageSection id="analytics" title="Hosting, security and analytics">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>Cloudflare delivers earthclock.fyi and provides hosting and security infrastructure. It processes technical request information, which can include IP addresses, requested URLs, timestamps, browser information, and security events, to deliver and protect the service. Cloudflare may also provide traffic statistics and performance monitoring through its infrastructure or configured account features. We have not verified which optional Cloudflare dashboard features or log retention settings are enabled, and no Cloudflare Web Analytics script was found in the checked application or production pages.</p>
            <p>Google Analytics is not currently installed in the application. The separately published Lovable hosted version has Lovable visitor analytics enabled, including click tracking. This is distinct from Cloudflare infrastructure processing; its presence on earthclock.fyi was not observed in the production pages checked.</p>
            <p>Lovable analytics uses no cookies, stores nothing on your device, does not keep IP addresses, and does not identify visitors. It records pages visited, where visitors came from, their country, browser, operating system and device type, time on page, page loading speed, errors, and clicks on buttons and links. Detailed data is kept for 90 days and daily summaries for a year. Lovable collects this data for us. <a href="https://lovable.dev/privacy">Lovable&apos;s privacy policy</a> explains how it handles it.</p>
            <p>On the Lovable hosted version, we record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and does not identify you. The editor preview is not counted as a published site visit.</p>
          </div>
        </PageSection>

        <PageSection id="advertising" title="Advertising and sponsorship">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>Earthclock.fyi offers direct Founding Sponsor placements, clearly identified as advertising and separate from the time tools. The current application does not load Google AdSense ads, advertising network scripts, tracking pixels, or personalized advertising cookies. An AdSense verification reference and ads.txt entry are present; these alone do not activate ads or establish that the AdSense application has been approved.</p>
            <p>Sponsor links open an advertiser&apos;s website, where its privacy practices apply. Sponsor images hosted by an external provider may cause your browser to contact that provider automatically and disclose technical request information, including your IP address, even without a click. No active sponsor campaigns are currently configured.</p>
            <p>If Google AdSense is enabled in the future, Google and its advertising partners may use cookies or similar technologies to serve and measure ads, prevent fraud, and, where permitted, personalize advertising based on visits to this and other sites. Before activation, we will update this policy and implement applicable consent requirements and advertising privacy choices, including an appropriate consent platform where required by law or Google policy. Optional advertising technologies will require consent where applicable.</p>
            <p>You can review <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from partner sites</a> and manage Google advertising preferences through <a href="https://myadcenter.google.com/">My Ad Center</a>. These resources describe Google&apos;s services and do not imply those ads are active here. Browser cookie controls can also limit cookies; they do not replace any consent process we must provide. Sponsorship inquiries should be sent to <a href="mailto:advertise@earthclock.fyi">advertise@earthclock.fyi</a>.</p>
          </div>
        </PageSection>

        <PageSection id="third-party" title="External providers and international processing">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>The site requests font styles and files from Google Fonts. Your browser connects to Google&apos;s servers when loading these resources, which can disclose your IP address and technical request information to Google. See <a href="https://policies.google.com/privacy">Google&apos;s privacy policy</a>, <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare&apos;s privacy policy</a>, and the Lovable privacy policy linked above for provider information.</p>
            <p>For privacy correspondence, our designated arrangement uses Cloudflare Email Routing to forward mail and Proton Mail to receive and manage it, as identified by the site operator. These providers process message contents, sender and recipient addresses, attachments, and routing or delivery information as needed to provide their services. See <a href="https://proton.me/legal/privacy">Proton&apos;s privacy policy</a>. We have not independently verified delivery to the privacy mailbox or its forwarding destination. The provider arrangements for the separate advertising mailbox have not been confirmed, so we do not assume they are the same.</p>
            <p>Our providers may process information outside your province, Québec, or Canada. Information processed abroad may be subject to local laws and lawful access by authorities. Where applicable, we assess transfers and use appropriate contractual and organizational safeguards, including any required Québec privacy impact assessment before communicating personal information outside Québec. No specific storage country or exclusively Canadian processing is promised.</p>
          </div>
        </PageSection>

        <PageSection id="retention" title="Correspondence retention">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>Correspondence is kept as long as reasonably needed to respond to your inquiry, resolve requests, maintain necessary records and meet applicable legal obligations.</p>
            <p>When personal information received through email correspondence is no longer required for these purposes, it will be securely deleted, subject to applicable legal obligations.</p>
            <p>Provider records and backups may follow their own retention schedules. We have not verified the Cloudflare or email provider account retention settings; no specific period is promised for those records.</p>
          </div>
        </PageSection>

        <PageSection id="rights" title="Canadian and Québec privacy rights">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>Depending on the law that applies, including applicable Canadian private sector privacy law and Québec legislation, you may request information about our processing, access to personal information we hold, correction of inaccurate information, and withdrawal of consent, subject to legal or contractual restrictions. Deletion, portability of eligible computerized information, and cessation of dissemination or deindexing may be available where the relevant legal conditions are met. These rights are not unconditional and do not all apply in every case.</p>
            <p>Send your request to <a href="mailto:privacy@earthclock.fyi">privacy@earthclock.fyi</a>, describe the right you wish to exercise, and identify the relevant correspondence or information. We may request proportionate information to verify your identity or authority without collecting more than necessary. We will respond within the applicable legal timeframe and explain any lawful refusal or restriction. Withdrawal does not invalidate processing already lawfully completed.</p>
            <p>If you have a concern, contact our Privacy Officer first. You may also complain to the appropriate privacy regulator, including the <a href="https://www.priv.gc.ca/">Office of the Privacy Commissioner of Canada</a> or Québec&apos;s <a href="https://www.cai.gouv.qc.ca/">Commission d&apos;accès à l&apos;information</a>, as applicable.</p>
          </div>
        </PageSection>

        <PageSection id="security" title="Data security">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>We take reasonable measures to protect information used to operate the site and handle correspondence, including limiting access to information needed for those purposes. No internet transmission or storage method is completely secure. Where required, we will assess confidentiality incidents and notify affected people and the appropriate authority.</p>
          </div>
        </PageSection>

        <PageSection id="children" title="Children&apos;s privacy">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>The site is a general informational tool and is not directed to children under 13. We do not knowingly collect identifying personal information from children through the time tools. Where Québec law requires consent for collecting personal information from a child under 14, we will seek consent from a parent or tutor unless a legal exception applies. A parent or guardian who believes a child has sent us personal information should contact our Privacy Officer so we can assess and address it.</p>
          </div>
        </PageSection>

        <PageSection id="external-links" title="External links">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>External websites have their own privacy policies, which we do not control. Review those policies before providing information. Ordinary email and sponsor links require you to click; externally hosted fonts and any external sponsor images can load automatically.</p>
          </div>
        </PageSection>

        <PageSection id="changes" title="Changes to this policy">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>We will update this policy when practices change and identify approved publication and effective dates. Historical policy dates are preserved above. This revision and its dates remain pending final approval. Material changes requiring consent will be addressed through a separate consent process, not inferred from continued use.</p>
          </div>
        </PageSection>

        <PageSection id="contact" title="Privacy contact">
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p className="font-medium text-foreground">Privacy Officer: Earthclock.fyi</p>
            <p>For privacy related questions, concerns or requests, please contact: <a href="mailto:privacy@earthclock.fyi">privacy@earthclock.fyi</a>.</p>
            <p>For advertising and sponsorship inquiries, please contact: <a href="mailto:advertise@earthclock.fyi">advertise@earthclock.fyi</a>.</p>
          </div>
        </PageSection>
      </div>
    </SiteLayout>
  );
}
