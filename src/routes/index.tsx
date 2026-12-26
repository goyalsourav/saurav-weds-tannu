import { createFileRoute } from "@tanstack/react-router";
import { Events } from "@/components/wedding/Events";
import { Families } from "@/components/wedding/Families";
import { FamilyWelcome } from "@/components/wedding/FamilyWelcome";
import { Hero } from "@/components/wedding/Hero";
import { Footer } from "@/components/wedding/Nav";
import { Petals } from "@/components/wedding/Petals";
import { Rsvp } from "@/components/wedding/Rsvp";
import { EnvelopeEntrance } from "@/components/wedding/EnvelopeEntrance";
import { Blessing } from "@/components/wedding/Blessing";
import { PhotoGallery } from "@/components/wedding/PhotoGallery";

const TITLE = "Saurav & Tannu — Wedding Invitation";
const DESCRIPTION =
  "Join us for the wedding celebrations of Saurav & Tannu, 15–19 January 2027, Kantabanji. See the events and RSVP.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <EnvelopeEntrance>
      <div className="min-h-screen overflow-x-clip bg-background">
        <Petals />
        <main>
          <Blessing />
          <Hero />
          <Families />
          <Events />
          <PhotoGallery />
          <FamilyWelcome />
          <Rsvp />
        </main>
        <Footer />
      </div>
    </EnvelopeEntrance>
  );
}
