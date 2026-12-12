export function Sausage360Section() {
  return (
    <section id="saucisse-3d" className="scroll-mt-24 bg-ink py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <iframe
          src="/saucisse-360.html"
          title="Saucisse croustillante AVOMIC en 3D interactive"
          loading="lazy"
          sandbox="allow-scripts allow-top-navigation-by-user-activation"
          referrerPolicy="no-referrer"
          className="block h-[900px] w-full overflow-hidden rounded-xl border-0 shadow-xl lg:h-[780px]"
        />
      </div>
    </section>
  );
}
