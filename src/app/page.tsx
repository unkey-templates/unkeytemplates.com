import { DeploySteps } from '@/components/deploy-steps';
import { Gallery } from '@/components/gallery';

export default function Page() {
  return (
    <main className="pt-14 md:pt-24">
      <section className="container flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
        <h1 className="font-display text-[2rem] leading-[1.125] md:text-[2.5rem] lg:text-[3.5rem]">
          Fork a Real App.
          <br />
          Run It on <mark>Unkey.</mark>
        </h1>
        <p className="max-w-[33rem] text-base leading-relaxed tracking-[-0.01em] text-gray-60 md:text-lg lg:max-w-[29rem]">
          Seven open source apps and APIs that run on Unkey, the compute platform. Try the live
          demo, read the code, then fork it and deploy your own.
        </p>
      </section>

      <Gallery />
      <DeploySteps />
    </main>
  );
}
