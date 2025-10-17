"use client"

import Image from "next/image";
import { Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const certificationIds = ["cert1", "cert2", "cert3", "cert4", "cert5", "cert6"];

export default function Certifications() {
  const certificationImages = PlaceHolderImages.filter((img) =>
    certificationIds.includes(img.id)
  );

  return (
    <section id="certifications" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Licenses & Certifications</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A collection of my professional certifications and licenses.
            </p>
          </div>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {certificationImages.map((cert) => (
              <CarouselItem key={cert.id} className="md:basis-1/2 lg:basis-1/2">
                <div className="p-1">
                  <Card className="overflow-hidden">
                    <CardContent className="flex flex-col items-center justify-center p-0">
                      <Image
                        src={cert.imageUrl}
                        alt={cert.description}
                        width={600}
                        height={400}
                        className="aspect-[3/2] w-full object-cover"
                        data-ai-hint={cert.imageHint}
                      />
                      <div className="p-4 bg-background w-full">
                         <div className="flex items-center gap-2">
                           <Award className="h-5 w-5 text-primary"/>
                           <p className="font-semibold">{cert.description}</p>
                         </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
