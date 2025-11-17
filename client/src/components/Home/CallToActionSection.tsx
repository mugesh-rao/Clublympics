import React from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { CTA } from "../../asset";

export const CallToActionSection = (): JSX.Element => {
  return (
    <section className="w-full py-12 md:py-20 lg:py-[150px] flex justify-center px-4 md:px-0">
      <Card className="w-full max-w-[1400px] min-h-[300px] md:min-h-[350px] lg:h-[425px] bg-black rounded-2xl md:rounded-3xl overflow-hidden" style={{ backgroundImage: `url(${CTA})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <CardContent className="flex items-center justify-center h-full py-12 md:py-16 px-4">
          <div className="flex flex-col items-center gap-6 md:gap-8">
            <div className="text-center">
              <h2 className="font-sans text-white text-2xl md:text-3xl lg:text-[42px] tracking-[-1.12px] leading-tight md:leading-[56px] mb-2">
                Join the ultimate fitness
              </h2>
              <h2 className="font-sans text-white text-2xl md:text-3xl lg:text-[41px] tracking-[-1.12px] leading-tight md:leading-[56px]">
                competition experience
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full sm:w-auto">
              <Button 
                onClick={() => window.location.href = '/upcoming-events'} 
                className="h-10 md:h-12 px-6 md:px-8 rounded-[20px] bg-orange-400 text-black hover:bg-orange-300 w-full sm:w-auto transition-colors duration-300"
              >
                <span className="font-sans text-sm md:text-base tracking-wide">
                  Register Now
                </span>
              </Button>

              <Button
                onClick={() => window.location.href = '/race-format'}
                variant="outline"
                className="h-10 md:h-12 px-6 md:px-8 rounded-[20px] bg-transparent text-white border-2 border-orange-400 hover:bg-orange-400 hover:text-black w-full sm:w-auto transition-all duration-300"
              >
                <span className="font-sans text-sm md:text-base tracking-wide">
                  View Race Format
                </span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
