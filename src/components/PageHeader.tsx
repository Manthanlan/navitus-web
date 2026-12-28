import Reveal from "@/components/Reveal";

export default function PageHeader({ title }: { title: string }) {
  return (
    <section className="earth-gradient grid min-h-[55svh] place-items-center px-5 pt-36 pb-20 text-center">
      <Reveal y={16} duration={0.5}>
        <span aria-hidden="true" className="mx-auto mb-5 block h-1 w-12 rounded-full bg-brand" />
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
      </Reveal>
    </section>
  );
}
