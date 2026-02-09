import { Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative h-[70vh] w-full overflow-hidden bg-background">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(/images/footer-bcg.png)",
          backgroundPosition: "top center",
        }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-foreground/40 via-foreground/60 to-foreground/30 pointer-events-none" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 py-12">
        <div className="text-center space-y-6 max-w-2xl">
          <h1 className="font-playfair text-3xl text-white font-light tracking-wide">
            Thank you for celebrating with us
          </h1>
          <p className="font-montserrat text text-white/90 font-light">
            Aishah & Ibraheem 
          </p>
          <p className="font-montserrat text-white/50 text-sm pt-8">
            © {currentYear} • Made with love ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}





// import Image from "next/image";


// export function Footer() {
//   return (
//     <footer className="relative h-80vh w-full overflow-hidden bg-background ">
//       {/* Background image with overlay */}
//       <div
//         className="absolute inset-0 bg-cover bg-center min-h-full "
//         style={{
//           backgroundImage: "url(/images/footer-bcg.png)",
//           backgroundPosition: "top center",
//         //   backgroundAttachment: "fixed",
//         }}
//       />
//       <div className="absolute inset-0 bg-linear-to-b from-foreground/40 via-foreground/60 to-foreground pointer-events-none" />

//       {/* Content */}
//       <div className="relative h-full flex flex-col items-center justify-center px-4">
//         <div className="text-center space-y-6 max-w-2xl">
//           <h1 className="font-playfair text-4xl text-primary font-light tracking-wide">
//             <span className="text-white">Aishah & Ibrahim</span>
//           </h1>
//           <p className="font-montserrat text-xl md:text-2xl text-background/60 font-light tracking-wide">
//             Forever begins here
//           </p>
//         </div>
          
//       </div>
//     </footer>
//   );
// }