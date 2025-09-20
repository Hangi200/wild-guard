import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // Import Link for routing
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faBars, faChildren, faEnvelope, faGamepad, faGlobe, faGrinStars, faNotesMedical, faPaperPlane, faPeopleRoof, faPersonDigging, faPhone, faShieldHeart, faWarehouse } from '@fortawesome/free-solid-svg-icons'
import morning from "./assets/mainlogo.jpg";
import health from "./assets/people.jpeg";
import amina from "./assets/amina.jpg";
import juma from "./assets/juma.jpg";
import rebeca from "./assets/rebeca.jpg";
import fatuma from "./assets/fatuma.jpg";
import health1 from "./assets/healthcare.jpeg"
import health2 from "./assets/madam.jpeg"
import health3 from "./assets/teng.jpeg"
import health4 from "./assets/news2.jpg"
import health5 from "./assets/news3.jpg"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { Autoplay } from 'swiper/modules';
import { faLocationDot } from "@fortawesome/free-solid-svg-icons/faLocationDot";




function App() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [navOpen, setNavOpen] = useState(false); // State for mobile menu
  const testimonials = [
    {
      name: "Community Workshop on Wildlife Safety",
      image: health3,
      quote: "Over 100 villagers participated in our latest workshop in Arusha, learning practical skills for safely navigating areas frequented by wildlife. Trainers demonstrated how to identify animal tracks, respond to encounters with elephants or lions, and implement preventative measures in local homes and farms. The workshop strengthens the community’s knowledge and fosters a culture of coexistence with wildlife",
    },
    {
      name: "New Anti-Poaching Drones Deployed",
      image: health2,
      quote: "WildGuard has launched a fleet of advanced drones in Mikumi National Park to monitor wildlife in real-time. These drones provide aerial surveillance over vast areas, helping rangers detect poaching activities before they escalate. By combining technology with on-ground efforts, we aim to protect endangered species and ensure that communities living near the park stay safe from human-wildlife conflicts",
    },
    {
      name: "Successful Elephant Rescue in Serengeti",
      image: health4,
      quote: "Thanks to timely reports from our SMS alert system, a young elephant trapped in a poacher’s snare in the Serengeti was rescued safely by our ranger team. The rescue operation highlighted the effectiveness of combining technology, community vigilance, and quick response. It serves as a powerful reminder of how coordinated conservation efforts can save lives and protect endangered species.",
    },

     {
      name: "Mobile Ranger App Launched",
      image: health5,
      quote: "A new mobile app has been rolled out for rangers, enabling them to report poaching incidents, track wildlife, and coordinate patrols in real-time. The app improves efficiency, safety, and rapid response in conservation efforts.",
    }
  ];
  const [openModal, setOpenModal] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  const handleReadMore = (index) => {
    setExpandedIndex(index === expandedIndex ? null : index); // Toggle visibility
  };
  
  const handleReadMuch = (testimonial) => {
    setSelectedTestimonial(testimonial);
    setOpenModal(true);
  };

  const closeModal = () => {
    setOpenModal(false);
    setSelectedTestimonial(null);
  };
  return (
    <div className="font-sans bg-gray-100">
      {/* Header Section */}
    <header className="bg-green-950 text-white py-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4">
        {/* Logo and title */}
        <div className="flex items-center space-x-3">
          <img
            src={morning}
            alt="Event 1"
            className="w-10 h-10 object-cover rounded-lg"
          />
          <h1 className="text-xl sm:text-lg font-semibold">Wild Guard</h1>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setNavOpen(!navOpen)}
        >
          <FontAwesomeIcon icon={faBars} />
        </button>

        {/* Navigation Links */}
        <nav
          className={`absolute md:relative top-[5px] left-0 w-full md:w-auto ${
            navOpen ? 'block' : 'hidden'
          } md:flex bg-gray-700 md:bg-transparent`}
        >
          <ul className="flex flex-col md:flex-row md:space-x-6 text-center md:text-left px-15 md:p-0">
            <li>
              <a href="#home" className="block py-2 px-2 font-medium hover:text-gray-300">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="block py-2 px-2 font-medium hover:text-gray-300">
                About
              </a>
            </li>
            
            <li>
              <a href="#testmonials" className="block py-2 px-2 font-medium hover:text-gray-300">
                News
              </a>
            </li>
            <li>
              <a href="#services" className="block py-2 px-2 font-medium hover:text-gray-300">
                Testimonials
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="bg-green-800 text-lime-50 px-6 py-2 rounded-lg hover:bg-green-500 transition duration-300 inline-block mt-2 md:mt-0"
              >
                Donate Now
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
 


      {/* Hero Section */}
      <section
  id="home"
  className="relative bg-green-900 h-[400px] items-center bg-cover bg-center text-white py-20 text-center px-4"
  style={{ backgroundImage: `url(${health})` }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/80 z-0"></div>

  {/* Content */}
  <div className="relative z-10 max-w-4xl h-auto mx-auto">
    <h2 className="text-5xl sm:text-4xl text-green-500 font-bold mb-4">
      Welcome to Wild Guard Foundation
    </h2>
    <p className="text-xl font-semibold  mb-6">
    Leveraging technology and community action to safeguard Africa’s
     wildlife and promote sustainable coexistence.

    </p>
    <a
      href="#testmonials"
      className="bg-green-800 text-lime-50 px-6 py-3 rounded-lg hover:bg-green-500 transition duration-300 inline-block"
    >
      See Our News
    </a>
  </div>
</section>


      {/* About Section */}
      <section id="about" className="py-16 bg-white px-16">
      <div class="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 p-5 lg:mx-0 lg:max-w-none lg:grid-cols-2">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-6">About Us</h3>
          <p className="text-lg text-gray-700 leading-relaxed text-justify">
          We are a team of conservationists, technologists, and community leaders dedicated to protecting Africa’s
          biodiversity. Through technology, education, and active community engagement, we create solutions that prevent poaching, educate locals, and empower communities to live safely alongside wildlife.

          </p>
          <p className="text-lg text-gray-700 leading-relaxed text-justify pt-5">
          Our mission is to connect communities, rangers, and conservationists using real-time alerts, educational programs, and engaging initiatives to protect wildlife and preserve our natural heritage.
           </p>
        </div>
        <img src={health1} alt="" />
        </div>
        {/* <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-5 py-5 space-y-2 ">
            <div className="bg-white shadow-lg rounded-lg p-5 items-center">
              <h4 className="text-xl font-semibold text-center mb-4 text-green-950">Our Mission</h4>
              <p className="text-gray-700 text-center">empowering people to gain more control over their health” 
                we serve to empower communities with resources 
                and skills that enable them to live heathier life styles through sustainable and community 
                driven initiatives, bridging the gap between ignorance, diseases, and poverty.</p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h4 className="text-xl font-semibold mb-4 text-center text-green-950">Our Vision</h4>
              <p className="text-gray-700 text-center">being the leading force in creating a future where people are empowered to live healthier, 
                more fulfilling lives.</p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h4 className="text-xl font-semibold mb-4 text-center text-green-950">Our Values</h4>
              <p className="text-gray-700 text-center">.Quality of care, financial responsibility, Empathy</p>
              <span><p className="text-gray-700 text-center">.learning, Intergrity, inclusion, Resilience, Health sustainability.</p></span>
            </div>
            </div> */}

            {/* our history */}
            <div class="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 pb-7 lg:mx-0 lg:max-w-none p-5 lg:grid-cols-2">
            <img src={health} alt="" />
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-6">Our History</h3>
          <p className="text-lg text-gray-700 leading-relaxed text-justify">
          
WildGuard was founded with a single mission: to protect Africa’s wildlife while empowering the communities that live alongside it. Recognizing the growing threat of poaching and human-wildlife conflict, a group of conservationists, technologists, and community leaders came together to create a solution that combines real-time alerts, education, and community engagement.

Since its inception, WildGuard has worked closely with villages, schools, and local rangers to prevent poaching incidents, teach safety practices, and inspire a new generation of conservation champions. Our journey is driven by the belief that wildlife protection and community empowerment go hand in hand.

          </p>
          {/* <p className="text-lg text-gray-700 leading-relaxed text-justify">
          So she developed the passion of being an ambassador for healthier communities for people living with disabilities and most vulnerable communities, taking
cognizant of the suffering of households in Dodoma and Dar es salaam Tanzania, who live below the poverty
line; yet, compounded by numerous needs to reach full potential and live fulfilling lives.
 
           </p> */}
        </div>     
        </div>      
      </section>


        {/* News Section */}
      <section id="testmonials" className="bg-green-50 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-2xl font-bold mb-2">Our News</h3>
        <p className="pb-5"></p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pt-5">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white shadow-lg  p-5 px-10">
              <div className="flex flex-col items-center text-center">
                <div className=" w- flex justify-center items-center bg-green-50 shadow-xl  mb-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className=""
                  />
                </div>
                <h4 className="text-xl font-semibold mb-3 text-green-950">{testimonial.name}</h4>
                <p className="text-gray-700">
                  {testimonial.quote.substring(0, 100)}...
                </p>
                <button
                  onClick={() => handleReadMuch(testimonial)}
                  className="mt-4 text-green-900 hover:text-green-800"
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {openModal && selectedTestimonial && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-xl w-full max-w-md text-center shadow-lg">
            <h4 className="text-xl font-bold mb-3 text-green-950">{selectedTestimonial.name}</h4>
            <p className="text-gray-700 text-justify mb-5">{selectedTestimonial.quote}</p>
            <div className="flex justify-center gap-3">
              <button
                onClick={closeModal}
                className="bg-green-900 text-white py-2 px-4 rounded-md hover:bg-green-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>

      {/* Services Section */}
      <section id="services" className="bg-white py-16 px-4 pt-5">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-6">Our Testimonials</h3>
          <Swiper
  modules={[Autoplay]}
  autoplay={{ delay: 2000, disableOnInteraction: false }}
  loop={true}
  spaceBetween={20}
  breakpoints={{
    0: { slidesPerView: 1 },
    640: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  }}
>
         <SwiperSlide>
  <div className="bg-white shadow-lg rounded-lg p-5 px-10">
    <div className="flex flex-col items-center text-center">
      <div className="w-20 h-20 flex justify-center items-center bg-green-50 shadow-xl rounded-full mb-3 overflow-hidden">
        {/* Replace icon with image */}
        <img 
          src={amina} 
          alt="Amina Saidi"
          className="w-full h-full object-cover"
        />
      </div>
      <h4 className="text-xl font-semibold mb-3 text-green-950">
        Amina Saidi
        <p className="text-lg">Dar es Salaam</p>
      </h4>
      <p className="text-gray-700">
        Thanks to the alerts, our village avoided a dangerous elephant encounter. 
        This program truly saves lives!
      </p>
    </div>
  </div>
</SwiperSlide>


  {/* Slide 2 */}
  <SwiperSlide>
    <div className="bg-white shadow-lg rounded-lg p-5 px-10">
      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 flex justify-center items-center bg-green-50 shadow-xl rounded-full mb-3 overflow-hidden">
        {/* Replace icon with image */}
        <img 
          src={juma} 
          alt="Amina Saidi"
          className="w-full h-full object-cover"
        />
        </div>
        <h4 className="text-xl font-semibold mb-3 text-green-950">Juma Saidi <p>Mikumi</p>
</h4>
        <p className="text-gray-700">The community clean-up events taught our kids how to protect the forest and wildlife around us.</p>
      </div>
    </div>
  </SwiperSlide>

  {/* Slide 3 */}
  <SwiperSlide>
    <div className="bg-white shadow-lg rounded-lg p-5 px-10">
      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 flex justify-center items-center bg-green-50 shadow-xl rounded-full mb-3 overflow-hidden">
        {/* Replace icon with image */}
        <img 
          src={rebeca} 
          alt="Amina Saidi"
          className="w-full h-full object-cover"
        />
        </div>
        <h4 className="text-xl font-semibold mb-3 text-green-950">Rebeca Paul <p>Serengeti Ranger</p></h4>
        <p className="text-gray-700">With the SMS alert systems, our team can monitor large areas efficiently. We’ve been able to rescue animals and prevent poaching incidents more effectively than ever before.</p>
      </div>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div className="bg-white shadow-lg rounded-lg p-5 px-10">
      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 flex justify-center items-center bg-green-50 shadow-xl rounded-full mb-3 overflow-hidden">
        {/* Replace icon with image */}
        <img 
          src={fatuma} 
          alt="Amina Saidi"
          className="w-full h-full object-cover"
        />
        </div>
        <h4 className="text-xl font-semibold mb-3 text-green-950">Fatuma<p>Arusha</p> 
        </h4>
        <p className="text-gray-700">I learned how to report suspicious activity safely and now feel part of wildlife conservation.</p>
      </div>
    </div>
  </SwiperSlide>

  {/* <SwiperSlide>
    <div className="bg-white shadow-lg rounded-lg p-5 px-10">
      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 flex justify-center items-center bg-green-50 shadow-xl rounded-full mb-3">
          <FontAwesomeIcon icon={faGamepad} className="text-3xl text-green-800 cursor-pointer" />
        </div>
        <h4 className="text-xl font-semibold mb-3 text-green-950">Michezo Advocacy</h4>
        <p className="text-gray-700">Advocating for health issue vie sports and games.</p>
      </div>
    </div>
  </SwiperSlide> */}

  {/* <SwiperSlide>
    <div className="bg-white shadow-lg rounded-lg p-5 px-10">
      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 flex justify-center items-center bg-green-50 shadow-xl rounded-full mb-3">
          <FontAwesomeIcon icon={faPeopleRoof} className="text-3xl text-green-800 cursor-pointer" />
        </div>
        <h4 className="text-xl font-semibold mb-3 text-green-950">University Youth Club Mentorships</h4>
        <p className="text-gray-700">Mentoring young professions.</p>
      </div>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div className="bg-white shadow-lg rounded-lg p-5 px-10">
      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 flex justify-center items-center bg-green-50 shadow-xl rounded-full mb-3">
          <FontAwesomeIcon icon={faWarehouse} className="text-3xl text-green-800 cursor-pointer" />
        </div>
        <h4 className="text-xl font-semibold mb-3 text-green-950">Capacity Building</h4>
        <p className="text-gray-700">For health care workers on public health .</p>
      </div>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div className="bg-white shadow-lg rounded-lg p-5 px-10">
      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 flex justify-center items-center bg-green-50 shadow-xl rounded-full mb-3">
          <FontAwesomeIcon icon={faNotesMedical} className="text-3xl text-green-800 cursor-pointer" />
        </div>
        <h4 className="text-xl font-semibold mb-3 text-green-950">Healthy Education</h4>
        <p className="text-gray-700">Educating communities for healthier tomorrows.</p>
      </div>
    </div>
  </SwiperSlide> */}
</Swiper>
        </div>
      </section>


    


      {/* newslatter Section */}
      <section id="contact" className="py-12 bg-green-50 text-gray-800 px-4">
  <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
    
    <div className="space-y-2 md:w-1/2">
      <h3 className="text-2xl font-bold text-green-900">Newsletter</h3>
      <p className="text-base text-gray-700">
        Get the latest updates from Wild Guard Foundations.
      </p>
    </div>

    <div className="flex items-center gap-2 md:w-1/2 w-full">
      <input
        type="email"
        placeholder="Enter your email"
        className="w-full px-4 py-2 border border-green-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-100"
      />
      <button
        type="submit"
        className="bg-green-900 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-300"
      >
        <FontAwesomeIcon icon={faPaperPlane} className="text-lg" />
      </button>
    </div>

  </div>
</section>


      {/* Contact Section */}
      <section id="contact" className="py-16 bg-green-950 text-white px-4">
  <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12">
    
    {/* Left Side: Info */}
    <div className="p-5 space-y-5">
      <h3 className="text-3xl font-bold">Get In Touch</h3>
      <p className="text-lg text-gray-100 leading-relaxed text-justify">
        Whether you have questions, feedback, or want to collaborate, we’d love to hear from you.
        wild Guard Foundation is committed to building safe community, wildlife and preserving our natural heritage.
      </p>
      <ul className="space-y-3 text-base text-gray-100">
        <li> <FontAwesomeIcon icon={faLocationDot} className="text-lg" /> <strong>Location:</strong> Dar es salaam, Dodoma</li>
        <li> <FontAwesomeIcon icon={faPhone} className="text-lg" /> <strong> Phone Number:</strong>  <a href="tel:+255714403767  " className="">+255714129452  </a></li>
        <li> <FontAwesomeIcon icon={faEnvelope} className="text-lg" /> <strong>Email:</strong> <a href="mailto:info@wildguard.org " className="">wildguardfoundation.org</a></li>
        <li> <FontAwesomeIcon icon={faGlobe} className="text-lg" /> <strong>Website:</strong> <a href="https://wildguard.org" target="_blank" className="">wildguardfoundation.org</a></li>
        <li> <FontAwesomeIcon icon={faInstagram} className="text-lg" /> <strong> Instagram:</strong> <a href="https://instagram.com/wildguard" target="_blank" className="">@wildguard</a></li>
      </ul>
    </div>

    {/* Right Side: Form */}
    <form className="bg-green-50 rounded-lg p-6 shadow-md space-y-4 text-gray-800">
    <h3 className="text-3xl font-bold">Send a message</h3>
      <div>
        <label className="block font-medium mb-1">Full Name</label>
        <input
          type="text"
          placeholder="Your name"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>
      <div>
        <label className="block font-medium mb-1">Email</label>
        <input
          type="email"
          placeholder="you@example.com"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>
      <div>
        <label className="block font-medium mb-1">Message</label>
        <textarea
          rows="5"
          placeholder="Your message..."
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        ></textarea>
      </div>
      <button
        type="submit"
        className="bg-green-900 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition duration-300"
      >
        Send Message
      </button>
    </form>
  </div>
</section>


      {/* Footer */}
      <div className="bg-gray-100">
      <footer className="bg-green-700 text-white py-6 text-center">
        <p>&copy; 2025 Wild Guard Foundation. All Rights Reserved.</p>
      </footer>
      </div>
    </div>
  );
}

export default App;
