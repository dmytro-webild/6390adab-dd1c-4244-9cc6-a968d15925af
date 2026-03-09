"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, Sparkles, Bell } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="smallMedium"
      sizing="mediumLargeSizeMediumTitles"
      background="circleGradient"
      cardStyle="layered-gradient"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Radiant Smile Dental"
          navItems={[
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Testimonials", id: "testimonials" },
          ]}
          button={{
            text: "Book Appointment",            href: "#contact"}}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Exceptional Dental Care Meets Modern Comfort"
          description="Experience premium dentistry in a serene environment. Our expert team combines advanced technology with compassionate care to create your perfect smile."
          tag="Award-Winning Practice"
          tagIcon={Award}
          background={{ variant: "glowing-orb" }}
          kpis={[
            { value: "25+", label: "Years Excellence" },
            { value: "10,000+", label: "Happy Patients" },
            { value: "99.9%", label: "Satisfaction Rate" },
          ]}
          enableKpiAnimation={true}
          buttons={[
            { text: "Schedule Now", href: "#contact" },
            { text: "Learn More", href: "#services" },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/equipment-dental-instruments-dentist-s-office-tools-close-up_8353-1676.jpg"
          imageAlt="Modern luxury dental office reception"
          mediaAnimation="blur-reveal"
          imagePosition="right"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardOne
          title="Our Premium Services"
          description="Comprehensive dental solutions designed to enhance your smile and oral health with the latest technology and expert care."
          tag="Complete Dental Care"
          tagIcon={Sparkles}
          textboxLayout="default"
          features={[
            {
              title: "Cosmetic Dentistry",              description: "Achieve your dream smile with advanced whitening, veneers, and smile design treatments.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-dentist-patient_23-2149164297.jpg",              button: { text: "Learn More", href: "#services" }
            },
            {
              title: "Implants & Restorations",              description: "Natural-looking replacements for missing teeth using state-of-the-art implant technology.",              imageSrc: "http://img.b2bpic.net/free-photo/dentist-with-face-shield-reviewing-panoramic-mouth-x-ray-image-patient-global-pandemic-assistant-doctor-talking-with-senior-woman-wearing-suit-coverall-protection-suit-mask-gloves_482257-3235.jpg",              button: { text: "Learn More", href: "#services" }
            },
            {
              title: "Preventive Care",              description: "Regular cleanings, screenings, and education to maintain your optimal oral health.",              imageSrc: "http://img.b2bpic.net/free-photo/dentist-showing-patient-how-brush-teeth_107420-74175.jpg",              button: { text: "Learn More", href: "#services" }
            },
            {
              title: "Orthodontics",              description: "Discreet and effective solutions including clear aligners and traditional braces.",              imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-hispanic-woman-with-braids-smiling_181624-60268.jpg",              button: { text: "Learn More", href: "#services" }
            },
            {
              title: "Emergency Dentistry",              description: "Prompt and professional care for dental emergencies and urgent situations.",              imageSrc: "http://img.b2bpic.net/free-photo/female-doctor-blue-uniform-making-pillow-gesture_176474-19602.jpg",              button: { text: "Learn More", href: "#services" }
            },
            {
              title: "Pediatric Dentistry",              description: "Gentle, specialized care designed to keep children's teeth healthy and beautiful.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-girl-writing-board_1098-1127.jpg",              button: { text: "Learn More", href: "#services" }
            },
          ]}
          gridVariant="bento-grid"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Your Smile, Our Passion" },
            { type: "image", src: "http://img.b2bpic.net/free-psd/dental-care-business-card_23-2150853833.jpg", alt: "Dental excellence symbol" },
          ]}
          useInvertedBackground={true}
          buttons={[
            { text: "Meet Our Team", href: "#team" },
            { text: "Our Story", href: "#story" },
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Premium Treatment Packages"
          description="Discover our carefully curated treatment packages designed for comprehensive dental care and exceptional value."
          tag="Special Offers"
          textboxLayout="default"
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          useInvertedBackground={false}
          products={[
            {
              id: "complete-smile",              brand: "Radiant Smile",              name: "Complete Smile Makeover",              price: "$3,500",              rating: 5,
              reviewCount: "248",              imageSrc: "http://img.b2bpic.net/free-photo/teenager-having-fun-together-with-her-friends_23-2149280905.jpg"},
            {
              id: "implant-restoration",              brand: "Radiant Smile",              name: "Single Implant Restoration",              price: "$1,850",              rating: 5,
              reviewCount: "312",              imageSrc: "http://img.b2bpic.net/free-photo/dentists-having-discussion-teeth-model_107420-65556.jpg"},
            {
              id: "whitening-plus",              brand: "Radiant Smile",              name: "Professional Whitening Plus",              price: "$450",              rating: 5,
              reviewCount: "524",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman_93675-131882.jpg"},
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="Patient Success Stories"
          description="Hear from patients who have transformed their smiles and improved their confidence with our expert care."
          tag="Real Results"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          speed={40}
          testimonials={[
            {
              id: "1",              name: "Sarah Mitchell",              handle: "@sarahmiles",              testimonial: "Dr. Johnson transformed my smile completely. The experience was comfortable, professional, and the results exceeded my expectations. Highly recommend!",              imageSrc: "http://img.b2bpic.net/free-photo/blond-business-woman-standing-with-crossed-arms_23-2148095775.jpg"},
            {
              id: "2",              name: "James Chen",              handle: "CEO, Tech Solutions",              testimonial: "Best dental practice I've ever visited. The team is caring, the facility is state-of-the-art, and the results speak for themselves.",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-caucasian-man_641386-12.jpg"},
            {
              id: "3",              name: "Emma Rodriguez",              handle: "@emmadiaries",              testimonial: "My teeth have never looked better! The cosmetic dentistry work was absolutely flawless. Worth every penny.",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-sincere-woman-with-afro-hair-smiles-broadly-has-white-perfect-teeth-doesnt-hide-positive-emotions-wears-knitted-sweater-isolated-brown-wall_273609-43964.jpg"},
            {
              id: "4",              name: "Michael Thompson",              handle: "Business Owner",              testimonial: "Professional staff, cutting-edge technology, and genuine care. This is the gold standard in dentistry.",              imageSrc: "http://img.b2bpic.net/free-photo/people-having-dinner-luxurious-restaurants_23-2151081911.jpg"},
            {
              id: "5",              name: "Jessica Wong",              handle: "@jesswong_style",              testimonial: "From anxiety to confidence! The team made me feel so comfortable. My new smile has changed my life.",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-businesswoman-smiling-camera_74855-3966.jpg"},
            {
              id: "6",              name: "David Martinez",              handle: "Attorney",              testimonial: "Exceptional results and outstanding customer service. I trust my smile to no one else.",              imageSrc: "http://img.b2bpic.net/free-photo/head-shot-stressed-young-african-american-man-touching-forehead-suffering-from-terrible-headache-working-computer-home-office-frustrated-confused-biracial-guy-having-painful-feelings-head_657921-937.jpg"},
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Stay Connected"
          title="Schedule Your Consultation"
          description="Get updates on new treatments, special offers, and dental health tips. Plus, receive a complimentary consultation."
          tagIcon={Bell}
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/side-view-chairs-airport_23-2148255982.jpg"
          mediaAnimation="blur-reveal"
          inputPlaceholder="Enter your email"
          buttonText="Schedule"
          termsText="We respect your privacy. Unsubscribe anytime."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Radiant Smile Dental"
          copyrightText="© 2025 Radiant Smile Dental. All rights reserved."
          columns={[
            {
              title: "Services",              items: [
                { label: "Cosmetic Dentistry", href: "#services" },
                { label: "Implants", href: "#services" },
                { label: "Orthodontics", href: "#services" },
                { label: "Preventive Care", href: "#services" },
              ],
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Meet Our Team", href: "#team" },
                { label: "Contact", href: "#contact" },
                { label: "Testimonials", href: "#testimonials" },
              ],
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "HIPAA", href: "#" },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
