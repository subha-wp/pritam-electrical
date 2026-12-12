import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const images = [
  {
    src: "/assets/image3.jpg",
    title: "Our office",
    text: "Where we plan projects and prepare quotes.",
  },
  {
    src: "/assets/image2.jpg",
    title: "Front desk",
    text: "Drop in or call about your job.",
  },
];

export default function ImageGrid() {
  return (
    <section className="py-10 my-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2  gap-6">
          {images.map(({ src, title, text }) => (
            <Card
              key={src}
              className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <Image
                src={src}
                alt={title}
                width={500}
                height={300}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-muted-foreground">{text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
