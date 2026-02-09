import Image from 'next/image';

interface TheCouple {
  name: string;
  image: string
  title: string;
  description: string;
}

const couple: TheCouple[] = [
  {
    name: "Jagunna Ibraheem",
    image: "/images/groom.jpeg",
    title: "The Groom",
    description:
      `Aderonke is truly a rare gem — loving, beautiful, gentle, 
      and deeply supportive in every sense. From the moment our paths 
      crossed, she has brought peace, joy, and light into my life in 
      ways words can hardly capture. Her kindness, patience, and 
      unwavering care continue to inspire me, and I thank God every 
      day for the blessing of having her by my side.`
  },
  {
    name: "Yebuwa Aishah",
    image: "/images/bride.jpg",
    title: "The Bride",
    description:
      `Omogbolahan Ayinde mi, where do I begin? From the very first day we met, 
      you spoke with a certainty that touched my heart — as if you already knew I 
      would be your wife. Your patience, your calm love, and the way you stayed 
      through my stubbornness and little tantrums made me choose you over and over again.
      I am forever grateful for the gift of you, my love.`
  },
  
];

export function MeetTheCouple() {
    return (
        <section className="relative py-20 px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-10">
            {couple.map((person, index) => (
                <div key={index} className={`flex flex-col space-y-4 items-center text-center md:max-w-sm lg:max-w-md ${index === 0 ? 'order-1' : 'order-3'}`}>
                    <div className="relative w-60 h-60 lg:w-80 lg:h-80 ring-2 ring-muted-foreground rounded-full overflow-hidden">
                        <Image
                            src={person.image}
                            // width={200}
                            // height={200}
                            fill
                            className="object-top w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-300"
                            alt="the bride picture"
                        />
                    </div>
                    <h3 className="font-playfair text-3xl text-primary ">{person.name}</h3>
                    <p className="font-montserrat">{person.description}</p>
                </div>

            ))}
            <Image src="/images/love-icon-1.png" width={150} height={150} alt="love-icon" className='order-2' />
        </section>
    )
}