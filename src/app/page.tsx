import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";

export default function Home() {
  return (
    <Container className="space-y-12 py-16">
      <SectionHeading
        as="h1"
        index="01"
        eyebrow="The product suite"
        title="GigCodeAfrica"
        highlight="Products"
        description="16 products for everyday work, from running a store to managing a community."
      />

      <SectionHeading
        eyebrow="Without an index"
        title="A plain section title"
      />

      <div className="flex flex-wrap gap-2">
        <Badge>Web</Badge>
        <Badge>Business</Badge>
        <Badge>Operations</Badge>
        <Badge>Community</Badge>
        <Badge tone="accent">Live</Badge>
      </div>
    </Container>
  );
}
