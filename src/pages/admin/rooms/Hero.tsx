import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { Link } from "react-router-dom";

const carouselItems = [
  {
    image: "https://i.ibb.co.com/tT7dYSN5/images.webp",
    title:
      " How to Stay in a Hostel Dorm Room Without Going Crazy",
    description:
      "A hostel is a type of budget-friendly accommodation, typically offering shared rooms and communal facilities like kitchens and lounges, popular among travelers, especially students and young people.",
  },
  {
    image: "https://i.ibb.co.com/p6VV0KpR/525325218.jpg",
    title:
      "Rooms bring HD video collaboration into any space – in the office, in the classroom, or at home.",
    description:
      "Hostels usually feature dormitory-style rooms with multiple beds, often bunk beds, where guests share the space with others.",
  },
  {
    image: "https://i.ibb.co.com/4nwDW18X/17onefamamstel-bedroom-12bed-bunkbed-scaled.webp",
    title:
      "When you hire a Regus Hostel room in Dhaka, you'll have access to a well-equipped room space with WiFi.",
    description:
      "The shared spaces and activities often foster a social and friendly atmosphere, making it easier to meet other travelers.",
  },
  {
    image: "https://i.ibb.co/4f0CS40/room-used-official-event-4.jpg",
    title:
      "Hostel spaces are the locations in a workplace where multiple people gather.",
    description:
      "While shared dorms are common, some hostels also offer private rooms and other amenities, depending on the specific hostel.",
  },
];

const Hero = () => {
  return (
    <Carousel>
      <CarouselContent>
        {carouselItems.map((item, index) => (
          <CarouselItem key={index}>
            <div
              className="relative md:px-12 w-full p-4 mt-2 md:mt-16 min-h-[500px] flex items-center justify-center"
              style={{
                backgroundImage: `url('${item.image}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-black opacity-60"></div>
              <div className="relative z-10 text-center text-white">
                <h1 className="mb-5 md:px-28 text-3xl md:text-5xl font-bold">
                  {item.title}
                </h1>
                <p className="mb-5 text-xl ">{item.description}</p>
                <Link
                  to="/rooms"
                  className="bg-cyan-500 mt-8 text-white text-base hover:bg-pink-500 font-medium py-3 px-5 tracking-wider rounded-lg"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="bg-cyan-500 mt-12 md:mt-0 ml-16 text-white" />
      <CarouselNext className="bg-cyan-500 md:mt-0 mt-12 mr-16 text-white" />
    </Carousel>
  );
};

export default Hero;
