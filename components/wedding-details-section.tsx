import Image from "next/image";

interface Details {
  title: string;
  desc: string;
  Icon: string
//   Icon: LucideIcon
}

const details: Details[] = [
  {
    title: "Date & Time",
    Icon: "/images/icon-02.png",
    // Icon: Calendar,
    desc: "Saturday, 14th February 2026, 4:00 PM",
  },
  {
    title: "Venue",
    Icon: "/images/icon-03.png",
    // Icon: MapPin,
    desc: "Ijebu Imushin Muslim Community Hall, Ogun State, Nigeria",
  },
  {
    title: "Reception",
    Icon: "/images/couple-line.png",
    // Icon: ConciergeBell,
    desc: "Immediately following the ceremony at the same venue",
  },

]

export function WeddingDetails() {
  return (
    <>
    <section className="relative h-screen w-full overflow-hidden bg-background ">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center min-h-full "
        style={{
          backgroundImage: "url(/images/hero-section.png)",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-foreground/40 via-foreground/60 to-foreground pointer-events-none" />

      {/* Content */}
      <div className="relative h-full flex items-center justify-center ">
        <div className="space-y-6 w-full p-10  bg-primary/70 flex flex-wrap items-center justify-center md:justify-between gap-10">
          {details.map((detail, index) => (
            <div key={index} className="flex gap-4 max-w-80 items-center">
                {/* <detail.Icon className="text-accent w-8 h-8 shrink-0" /> */}
                <Image src={detail.Icon} alt="" width={70} height={70} className="text-accent shrink-0" />
                <div className="space-y-2">
                    <h3 className="font-playfair text-white uppercase font-light">{detail.title}</h3>
                    <p className="font-montserrat text-md text-background/60">{detail.desc}</p>
                </div>
            </div>
          ))}
        </div>
        {/* <Button className="absolute bottom-10 bg-accent hover:bg-accent/80 text-primary font-montserrat">
            RSVP Now
        </Button> */}
      </div>
    </section>
      <div className="">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.793451502507!2d3.9927606000000004!3d6.794967799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10396b7d21318af5%3A0x6d60ffc7ef3c4b5f!2sIIMC%20Events%20Centre%20Ijebu%20Imusin!5e0!3m2!1sen!2sng!4v1770148052858!5m2!1sen!2sng"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
   
    </>
  );
}