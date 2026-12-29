import { LegalPageContent } from "@/components/roadside/site";
import { createPageMetadata, getPublicRoute } from "@/lib/metadata";

export const metadata = createPageMetadata(getPublicRoute("/terms"));

export default function Page() {
  return (
    <LegalPageContent
      title="Terms of service"
      copy="The basics of using the GripAid website and requesting mobile roadside assistance."
      sections={[
        {
          heading: "Requesting help",
          body: "Submitting a form or calling dispatch starts a request. Arrival time depends on location, traffic, weather, and technician availability. If you are in immediate danger, contact local emergency services first.",
        },
        {
          heading: "Service scope",
          body: "GripAid provides mobile roadside assistance including tire help, jump starts, lockouts, minor roadside repairs, and towing when a vehicle cannot be made safe to continue.",
        },
        {
          heading: "Website use",
          body: "This site is provided to help drivers request assistance and understand coverage. Service details, pricing, and availability are confirmed by dispatch for each call.",
        },
      ]}
    />
  );
}
