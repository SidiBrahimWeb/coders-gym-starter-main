import Image1 from "../assets/tabs/1.webp";
import Image2 from "../assets/tabs/2.jpg";
import Image3 from "../assets/tabs/1.png";
import Image4 from "../assets/tabs/4.png";

// import Image1 from "../assets/tabs/men-1.png";
// import Image2 from "../assets/tabs/men-2.png";
// import Image3 from "../assets/tabs/men-3.png";
// import Image4 from "../assets/tabs/men-4.png";

export const NavbarMenu = [
  {
    id: 1,
    title: "Home",
    link: "/",
  },
  {
    id: 2,
    title: "Trainers",
    link: "#",
  },
  {
    id: 3,
    title: "Programs",
    link: "#",
  },
  {
    id: 4,
    title: "Articles",
    link: "#",
  },
  {
    id: 5,
    title: "Pricing",
    link: "#",
  },
];

export const ProductsData = [
  {
    id: 1,
    category: "Strength",
    image: Image1,
    title: "Men Strength Training",
    info: "High intensity workout for muscle growth",
    price: "$120",
  },
  {
    id: 2,
    category: "Fitness",
    image: Image2,
    title: "Dumbbells Set",
    info: "Professional dumbbells for men",
    price: "$100",
  },
  {
    id: 3,
    category: "Muscles",
    image: Image3,
    title: "Muscle Building Program",
    info: "Advanced muscle gain training",
    price: "$150",
  },
  {
    id: 4,
    category: "Fitness",
    image: Image4,
    title: "Power Training Plan",
    info: "Increase power and endurance",
    price: "$130",
  },
  {
    id: 5,
    category: "Muscles",
    image: Image1,
    title: "Chest & Arms Workout",
    info: "Focused upper body strength",
    price: "$110",
  },
  {
    id: 6,
    category: "Strength",
    image: Image2,
    title: "Full Body Strength",
    info: "Complete men workout routine",
    price: "$140",
  },
  {
    id: 7,
    category: "Fitness",
    image: Image3,
    title: "Men Conditioning",
    info: "Improve stamina and endurance",
    price: "$90",
  },
];

export const TestimonialsData = [
  {
    id: 1,
    name: "John Carter",
    text: "This program completely changed my strength and body shape. ",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    delay: 0.2,
  },
  {
    id: 2,
    name: "Michael Johnson",
    text: "Professional training plans with real results. Perfect for serious workouts.",
    img: "https://randomuser.me/api/portraits/men/45.jpg",
    delay: 0.5,
  },
  {
    id: 3,
    name: "David Wilson",
    text: "I gained muscle and confidence after following these programs.",
    img: "https://randomuser.me/api/portraits/men/56.jpg",
    delay: 0.8,
  },
  {
    id: 4,
    name: "Chris Anderson",
    text: "Best fitness experience I’ve had. Clean design and powerful training.",
    img: "https://randomuser.me/api/portraits/men/61.jpg",
    delay: 1.1,
  },
];

export default NavbarMenu;
