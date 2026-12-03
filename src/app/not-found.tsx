import { ButtonLink } from "@/components/ui/ButtonLink";
import { Accent } from "@/components/ui/SectionHeading";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center bg-ivory px-6 pt-28 text-center">
      <div>
        <p className="eyebrow text-royal">Page not found</p>
        <h1 className="display-lg mt-4">
          This path doesn&apos;t lead <Accent className="text-royal">anywhere… yet.</Accent>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-ink-soft">The page you are looking for may have moved. Let&apos;s take you back to school.</p>
        <ButtonLink href="/" className="mt-8">Back to home</ButtonLink>
      </div>
    </section>
  );
}
