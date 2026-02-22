import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import BgImage from "../assets/bg.png";
import Equipments from "../components/Equipments";
import Banner from "../components/Banner";
import BannerImage1 from "../assets/1.jpg";
import BannerImage2 from "../assets/2.jpg";
import TabComp from "../components/TabComp";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
const bgStyle = {
  backgroundImage: `url(${BgImage})`,
  backgroundRepeat: "no-reapt",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
};

const BannerData = {
  image: BannerImage1,
  title: "The Importants To Take Care Of Yourself",
  subtitle:
    "Id nam obcaecati sequi odio dolore officia magni reiciendis, architecto, eos, aut asperiores reprehenderit quas rerum omnis facilis quam eius doloribus maxime! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Beatae vero inventore assumenda ducimus alias doloribus.",
  link: "#",
};
const Banner2Data = {
  image: BannerImage2,
  title: "The Importants To Take Care Of Yourself",
  subtitle:
    " adipisicing elit. Id nam obcaecati sequi odio dolore officia magni reiciendis, architecto, eos, aut asperiores reprehenderit quas rerum omnis facilis quam eius doloribus maxime! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Beatae vero inventore assumenda ducimus alias doloribus.",
  link: "#",
};
const Home = () => {
  return (
    <div style={bgStyle}>
      <Navbar />
      <Hero />
      <Equipments />
      <Banner {...BannerData} />
      <TabComp />
      <Banner {...Banner2Data} />

      <Testimonials />
      <Footer />
    </div>
  );
};

export default Home;
