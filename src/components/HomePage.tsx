type HomePageProps = {
  language: "EN" | "SK";
};

const HomePage = ({ language }: HomePageProps) => (
  <main className="w-screen h-screen min-h-screen overflow-hidden relative">
    {/* Mobile: image full width on top, then text. Desktop: image in circle right, text left. */}
    <div className="flex flex-col md:flex-row h-full w-full p-4">
      {/* Circle with image, always visible, centered on mobile, right on desktop */}
      <div className="flex w-full md:w-1/2 items-center justify-center md:justify-start z-0 order-1 md:order-2 md:py-0 pr-0 lg:pl-4 pl-0">
        <div
          className="w-md h-md max-w-2xl max-h-2xl rounded-full overflow-hidden flex items-center justify-start mt-24 md:mt-0"
          style={{
            background: "#fff",
            boxShadow: "0 0 40px rgba(0,0,0,0.08)",
            position: "relative",
          }}
        >
          <img
            src="/ja1.png"
            alt="Background"
            className="object-cover w-full h-full"
            style={{ borderRadius: "50%", objectPosition: "left" }}
          />
        </div>
      </div>
      {/* Left content (text) */}
      <div className="w-full md:w-1/2 z-10 flex flex-col justify-center items-center md:items-end px-4 py-8 sm:px-8 order-2 md:order-1 min-h-[20vh]">
        <div className="max-w-md text-center md:text-right">
          <h2 className="text-2xl sm:text-3xl font-bold text-white-900 font-['Roboto']">
            Spoľahlivý vývoj webových a mobilných aplikácií.
          </h2>
          <p className="mt-4 text-gray-700 text-base text-md ">Kód, funkčnosť, výsledky.</p>
        </div>
      </div>
    </div>
    {/* Scroll down text and arrow centered at the bottom */}
    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-2 text-gray-700 text-base sm:text-lg font-medium z-20">
      Scroll down
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </main>
);

export default HomePage;
