import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { GemstoneColorPalette } from "@/components/ui/GemstoneColorPalette";
import { Palette, Sparkles } from "lucide-react";

export const metadata = {
  title: "Design System | Irisale",
  description:
    "Explore the gemstone-based color palette and design system of Irisale 2.0",
};

export default function DesignSystemPage() {
  const allBadgeVariants = [
    "primary",
    "secondary",
    "success",
    "warning",
    "error",
    "muted",
    "amethyst",
    "ruby",
    "topaz",
    "jade",
    "opal",
  ] as const;

  return (
    <>
      {/* Header */}
      <Section className="border-b border-border bg-gradient-to-b from-primary/5 to-transparent">
        <Container>
          <div className="flex items-center gap-3 mb-4">
            <Palette size={40} className="text-primary" />
            <h1 className="font-serif text-4xl font-bold text-text">
              Design System
            </h1>
          </div>
          <p className="text-text-secondary text-lg">
            Explore our gemstone-based color palette and design components
          </p>
        </Container>
      </Section>

      {/* Color Palette */}
      <Section>
        <Container>
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-text mb-2">
              Gemstone Color Palette
            </h2>
            <p className="text-text-secondary">
              Our color system is inspired by precious gemstones, with dark
              tones for light theme and light tones for dark theme.
            </p>
          </div>
          <GemstoneColorPalette />
        </Container>
      </Section>

      {/* Badge Showcase */}
      <Section variant="alternate">
        <Container>
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-text mb-2">
              Badge Components
            </h2>
            <p className="text-text-secondary">
              All available badge variants in different sizes
            </p>
          </div>

          <div className="space-y-8">
            {/* Small Badges */}
            <div>
              <h3 className="font-semibold text-text mb-4">Small Size</h3>
              <div className="flex flex-wrap gap-3">
                {allBadgeVariants.map((variant) => (
                  <Badge key={`sm-${variant}`} variant={variant} size="sm">
                    {variant}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Medium Badges */}
            <div>
              <h3 className="font-semibold text-text mb-4">
                Medium Size (Default)
              </h3>
              <div className="flex flex-wrap gap-3">
                {allBadgeVariants.map((variant) => (
                  <Badge key={`md-${variant}`} variant={variant} size="md">
                    {variant}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Large Badges */}
            <div>
              <h3 className="font-semibold text-text mb-4">Large Size</h3>
              <div className="flex flex-wrap gap-3">
                {allBadgeVariants.map((variant) => (
                  <Badge key={`lg-${variant}`} variant={variant} size="lg">
                    {variant}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Button Showcase */}
      <Section>
        <Container>
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-text mb-2">
              Button Components
            </h2>
            <p className="text-text-secondary">
              Primary, Secondary, Outline, and Ghost variants
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="outline">Outline Button</Button>
              <Button variant="ghost">Ghost Button</Button>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="sm">
                Small
              </Button>
              <Button variant="primary" size="md">
                Medium
              </Button>
              <Button variant="primary" size="lg">
                Large
              </Button>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="primary" isLoading>
                Loading...
              </Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Card Showcase */}
      <Section variant="alternate">
        <Container>
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-text mb-2">
              Card Components
            </h2>
            <p className="text-text-secondary">
              Cards with gemstone gradient backgrounds
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {["jade", "ruby", "topaz", "amethyst", "opal", "primary"].map(
              (color, index) => (
                <Card
                  key={color}
                  className={`bg-gradient-to-br from-${color}/10 to-${color}/5 hover:shadow-lg transition-all`}
                >
                  <CardBody className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className={`text-${color}`} size={24} />
                      <h3 className="font-serif text-xl font-bold text-text capitalize">
                        {color} Card
                      </h3>
                    </div>
                    <p className="text-text-secondary">
                      Example card with {color} gemstone gradient background
                    </p>
                    <Badge variant={color as any}>{color} badge</Badge>
                  </CardBody>
                </Card>
              ),
            )}
          </div>
        </Container>
      </Section>

      {/* Typography */}
      <Section>
        <Container>
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-text mb-2">
              Typography
            </h2>
            <p className="text-text-secondary">
              Font hierarchy and text styles
            </p>
          </div>

          <div className="space-y-6 max-w-3xl">
            <div>
              <h1 className="font-serif text-4xl font-bold text-text mb-2">
                Heading 1 - Serif Bold
              </h1>
              <p className="text-sm text-muted">
                font-serif text-4xl font-bold
              </p>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-bold text-text mb-2">
                Heading 2 - Serif Bold
              </h2>
              <p className="text-sm text-muted">
                font-serif text-3xl font-bold
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold text-text mb-2">
                Heading 3 - Serif Bold
              </h3>
              <p className="text-sm text-muted">
                font-serif text-2xl font-bold
              </p>
            </div>

            <div>
              <p className="text-text mb-2">
                Body text - This is the primary body text used throughout the
                application. It uses the sans-serif font family with normal line
                height for optimal readability.
              </p>
              <p className="text-sm text-muted">text-text (sans-serif)</p>
            </div>

            <div>
              <p className="text-text-secondary mb-2">
                Secondary text - Used for less important information or
                supporting text.
              </p>
              <p className="text-sm text-muted">text-text-secondary</p>
            </div>

            <div>
              <p className="text-muted mb-2">
                Muted text - Used for hints, placeholders, and disabled states.
              </p>
              <p className="text-sm text-muted">text-muted</p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
