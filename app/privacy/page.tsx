import { LegalPageContent } from "@/components/roadside/site";
import { createPageMetadata, getPublicRoute } from "@/lib/metadata";

export const metadata = createPageMetadata(getPublicRoute("/privacy"));

export default function Page() {
  return (
    <LegalPageContent
      title="Privacy policy"
      copy="How GripAid handles the details you share when you request roadside help."
      sections={[
        {
          heading: "What we collect",
          body: "When you call, email, or submit a request, we collect the details needed to dispatch help: your name, phone number, email, location, and a description of the vehicle issue.",
        },
        {
          heading: "How we use it",
          body: "We use this information to respond to roadside requests, confirm coverage, and follow up about the service. We do not sell personal information.",
        },
        {
          heading: "Contact",
          body: "Questions about privacy can be sent to help@gripaidroadside.com or discussed with dispatch at (307) 555-0133.",
        },
      ]}
    />
  );
}
