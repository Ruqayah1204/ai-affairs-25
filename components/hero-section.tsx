export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center animate-animate-bg"
        style={{
          backgroundImage: "url(/images/ai-affairs-bg-1.png)",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-foreground/40 via-foreground/60 to-foreground pointer-events-none" />

      {/* Content */}
      <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <div className="text-center space-y-4 md:space-y-6 max-w-2xl">
          <h1 className="font-playfair text-5xl sm:text-6xl md:text-7xl text-primary font-light tracking-wide">
            <span className="text-white">Aishah & Ibraheem</span>
          </h1>
          <p className="font-montserrat text-lg sm:text-xl md:text-lg text-background/60 font-light tracking-wide">
            A Celebration of Love
          </p>
          <div className="h-1 w-20 bg-linear-to-r rounded-full from-accent via-primary to-secondary mx-auto" />
          <p className="font-montserrat text-base sm:text-lg text-background/60 max-w-xl mx-auto">
            Join us as we celebrate our union and share in this joyous occasion
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 sm:bottom-10 flex flex-col items-center gap-2 animate-bounce">
          <span className="font-montserrat text-xs sm:text-sm text-muted-foreground">
            Scroll to explore
          </span>
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 text-accent"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}


// export function HeroSection() {
//   return (
//     <section className="relative h-screen w-full overflow-hidden bg-background ">
//       {/* Background image with overlay */}
//       <div
//         className="absolute inset-0 bg-cover bg-center animate-animate-bg"
//         style={{
//           backgroundImage: "url(/images/ai-affairs-bg-1.png)",
//           backgroundPosition: "center",
//         }}
//       />
//       <div className="absolute inset-0 bg-linear-to-b from-foreground/40 via-foreground/60 to-foreground pointer-events-none" />

//       {/* Content */}
//       <div className="relative h-full flex flex-col items-center justify-center px-4">
//         <div className="text-center space-y-6 max-w-2xl">
//           <h1 className="font-playfair text-6xl md:text-7xl text-primary font-light tracking-wide">
//             <span className="text-white">Aishah & Ibrahim</span>
//           </h1>
//           <p className="font-montserrat text-xl md:text-2xl text-background/60 font-light tracking-wide">
//             A Celebration of Love
//           </p>
//           <div className="h-1 w-20 bg-linear-to-r rounded-full from-accent via-primary to-secondary mx-auto" />
//           <p className="font-montserrat text-lg text-background/60 max-w-xl">
//             Join us as we celebrate our union and share in this joyous occasion
//           </p>
//         </div>

//         {/* Scroll indicator */}
//         <div className="absolute bottom-10 flex flex-col items-center gap-2 animate-bounce">
//           <span className="font-montserrat text-sm text-muted-foreground">
//             Scroll to explore
//           </span>
//           <svg
//             className="w-5 h-5 text-accent"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M19 14l-7 7m0 0l-7-7m7 7V3"
//             />
//           </svg>
//         </div>
//       </div>
//     </section>
//   );
// }