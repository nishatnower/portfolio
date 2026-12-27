const TECH_ICONS = [
  'devicon-react-original colored',
  'devicon-nextjs-original',
  'devicon-typescript-plain colored',
  'devicon-javascript-plain colored',
  'devicon-nodejs-plain colored',
  'devicon-express-original',
  'devicon-mongodb-plain colored',
  'devicon-postgresql-plain colored',
  'devicon-docker-plain colored',
  'devicon-kubernetes-plain colored',
  'devicon-amazonwebservices-plain-wordmark colored',
  'devicon-python-plain colored',
  'devicon-go-original-wordmark colored',
  'devicon-rust-original',
  'devicon-figma-plain colored',
  'devicon-tailwindcss-original colored',
];

function IconRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex items-center gap-16 px-8 text-3xl text-gray-500"
      aria-hidden={hidden || undefined}
    >
      {TECH_ICONS.map((icon) => (
        <i key={icon} className={icon} />
      ))}
    </div>
  );
}

export function TechMarquee() {
  return (
    <section className="overflow-hidden border-y border-white/10 py-10">
      <div className="marquee-track flex whitespace-nowrap">
        <IconRow />
        <IconRow hidden />
      </div>
    </section>
  );
}
