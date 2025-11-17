import { Card, CardContent } from "../ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "../ui/carousel";
import { Separator } from "../ui/separator";

export const VariantOptionsSection = (): JSX.Element => {
  // Testimonial data for mapping
  const testimonials = [
    {
      subtitle: "Race Duration",
      statistic: "1.5km",
      testimonial:
        "Each hybrid race starts with a 1.5km run, followed by strength events including Indian Club Swings, KB Snatch-to-Press, and Dumbbell Thrusters, finishing with another 1.5km run.",
      name: "Race Format",
      company: "Hybrid Competition",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
      hasGradientText: true,
    },
    {
      subtitle: "Age Requirement",
      statistic: "18+",
      testimonial:
        "Clublympics is open to all athletes aged 18 and above with valid ID. Registration is non-transferable and competitors are separated into Men's and Women's categories.",
      name: "Eligibility",
      company: "Competition Rules",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173",
      hasGradientText: false,
      companyOpacity: "opacity-40",
    },
    {
      subtitle: "Cities",
      statistic: "3",
      testimonial:
        "City championships are held in Delhi, Mumbai, and Bangalore. Winners from each city advance to the National Finale to compete for ultimate glory and territory marking.",
      name: "National League",
      company: "Multi-City Championship",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211",
      hasGradientText: false,
      isImage: false,
    },
  ];

  return (
    <section className="w-full py-16 relative bg-black">
      <div className="container mx-auto relative">
        <Carousel className="w-full">
          <CarouselContent className="py-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <Card className="h-[332px] bg-black rounded-2xl border border-gray-800 overflow-hidden">
                  <CardContent className="p-0 h-full relative">
                    <div className="p-6 flex justify-between h-full">
                      <div className="w-[300px]">
                        <div className="mb-4">
                          <div className="opacity-50 font-medium text-sm tracking-wide leading-[18.2px] text-gray-400">
                            {testimonial.subtitle}
                          </div>
                          <div className="font-normal text-[34.8px] tracking-[0] leading-[50px] text-white">
                            {testimonial.statistic}
                          </div>
                        </div>

                        <Separator className="bg-gray-800 my-4" />

                        <div className="font-medium text-base tracking-wide leading-[20.8px] text-gray-300">
                          {testimonial.testimonial}
                        </div>
                      </div>

                      <div className="w-[225px]">
                        {testimonial.isImage ? (
                          <img
                            className="h-[284px] w-[225px] filter grayscale hover:grayscale-0 transition-all duration-300"
                            alt="Testimonial"
                            src={testimonial.image}
                          />
                        ) : (
                          <>
                            <div
                              className="w-[225px] h-[225px] rounded-2xl bg-cover bg-center filter grayscale hover:grayscale-0 transition-all duration-300"
                              style={{
                                backgroundImage: `url(${testimonial.image})`,
                              }}
                            />

                            <div className="mt-4">
                              <div className="font-medium text-base tracking-wide leading-[20.8px] text-white">
                                {testimonial.name}
                              </div>

                              <div
                                className={`font-medium text-sm tracking-wide leading-[18.2px] mt-2 ${testimonial.companyOpacity || ""} ${
                                    testimonial.hasGradientText
                                    ? "text-orange-400"
                                    : "text-gray-400"
                                  }`}
                              >
                                {testimonial.company}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Gradient fades for carousel edges */}
        <div className="w-10 h-full absolute top-0 left-0 bg-[linear-gradient(270deg,rgba(0,0,0,0)_0%,rgba(0,0,0,1)_100%)]" />
        <div className="w-10 h-full absolute top-0 right-0 rotate-180 bg-[linear-gradient(270deg,rgba(0,0,0,0)_0%,rgba(0,0,0,1)_100%)]" />
      </div>
    </section>
  );
};
