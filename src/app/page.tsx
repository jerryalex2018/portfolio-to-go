import { Container } from "@/components/layout/container";
import { Button, ButtonLink } from "@/components/ui/button";

export default function Home() {
  return (
    <Container className="space-y-6 py-16">
      <h1 className="font-display text-4xl font-bold">Button preview</h1>

      <div className="flex flex-wrap items-center gap-3">
        <Button>Primary md</Button>
        <Button size="lg">Primary lg</Button>
        <Button variant="outline">Outline md</Button>
        <Button variant="outline" size="lg">
          Outline lg
        </Button>
        <Button disabled>Disabled</Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/products" size="lg">
          Link as primary
        </ButtonLink>
        <ButtonLink href="/about" variant="outline" size="lg">
          Link as outline
        </ButtonLink>
      </div>
    </Container>
  );
}
