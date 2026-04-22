import { useState } from "react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Check, Shield, Award, TrendingUp } from "lucide-react";
import founderImage from "../imports/bde_mama_imagee.jpg";
import logoImage from "figma:asset/218bab4be1a47d35f95aa907efc90bfeb96fa5a1.png";
import selfEmployedImage from "figma:asset/64eec966dc764fb7a9d7bcdf7db4a7eceb48c10d.png";
import limitedCompanyImage from "figma:asset/12337cc80bdb8bbf43a6749bf062155022db6cf5.png";
import individualsImage from "figma:asset/0324f8dc239d530b3c3eaad0363d0a0992952daf.png";
import FAQPage from "./FaqPage.jsx";

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [page, setPage] = useState("home");

  const openForm = () => {
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
  };
  const bookCall = () => {
    window.open(
      "https://calendly.com/aryang0719/free-consultation",
      "_blank",
    );
  };

  // If FAQ page is selected, render FAQ component
  if (page === "faq") {
    return (
      <div
        className="min-h-screen bg-white"
        style={{ fontFamily: "Inter, sans-serif" }}
      >
        <nav className="border-b border-gray-100 sticky top-0 bg-white z-50">
          <div className="max-w-[1440px] mx-auto px-16 py-5 flex justify-between items-center">
            <img
              src={logoImage}
              alt="Shivohum Accounting Firm"
              className="h-20 cursor-pointer"
              onClick={() => setPage("home")}
            />
            <button
              onClick={() => setPage("home")}
              className="text-gray-600 hover:text-[#0B3C5D] transition-colors"
            >
              ← Back to Home
            </button>
          </div>
        </nav>
        <FAQPage />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      {/* Navigation */}
      <nav className="border-b border-gray-100 sticky top-0 bg-white z-50">
        <div className="max-w-[1440px] mx-auto px-16 py-5 flex justify-between items-center">
          {/* Logo */}
          <img
            src={logoImage}
            alt="Shivohum Accounting Firm"
            className="h-20"
          />

          {/* Right Navigation */}
          <div className="flex items-center gap-10">
            {/* Navigation Links */}
            <div className="flex items-center gap-8 text-sm font-medium">
              <a
                href="#services"
                className="text-gray-600 hover:text-[#0B3C5D] transition-colors"
              >
                Services
              </a>

              <a
                href="#about"
                className="text-gray-600 hover:text-[#0B3C5D] transition-colors"
              >
                About
              </a>

              <a
                href="#pricing"
                className="text-gray-600 hover:text-[#0B3C5D] transition-colors"
              >
                Pricing
              </a>

              <a
                href="#blog"
                className="text-gray-600 hover:text-[#0B3C5D] transition-colors"
              >
                Blog
              </a>

              <button
                onClick={() => setPage("faq")}
                className="text-gray-600 hover:text-[#0B3C5D] transition-colors"
              >
                FAQ
              </button>
            </div>

            {/* Phone Number */}
            <a
              href="tel:07748186559"
              className="text-[#0B3C5D] text-sm font-semibold"
            >
              07748186559
            </a>

            {/* CTA Button */}
            <button
              onClick={bookCall}
              className="bg-[#0B3C5D] text-white px-6 py-2.5 text-sm font-medium hover:bg-[#094365] transition-colors rounded-sm"
            >
              Book a Call
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto px-16 py-24 text-center">
        <h1
          className="text-6xl mb-8 leading-tight max-w-5xl mx-auto"
          style={{
            fontFamily: "Playfair Display, serif",
            color: "#0B3C5D",
          }}
        >
          Expert Accounting & Tax Solutions for UK Small
          Businesses
        </h1>
        <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto">
          Professional accounting services tailored to UK
          businesses. From bookkeeping to tax planning, we help
          you focus on what matters most.
        </p>
        <button
          onClick={bookCall}
          className="bg-[#0B3C5D] text-white px-10 py-4 text-lg hover:bg-[#094365] transition-colors mb-4"
        >
          Get Started Today
        </button>
        <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
          <Check size={16} className="text-[#0B3C5D]" />
          No commitment required. Free initial consultation.
        </p>
      </section>

      {/* Credentials Strip */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-[1440px] mx-auto px-16 py-12">
          <div className="grid grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Award className="text-[#0B3C5D]" size={32} />
              </div>
              <div className="text-sm text-gray-500 mb-1">
                Certified
              </div>
              <div
                className="text-lg"
                style={{ color: "#0B3C5D" }}
              >
                FCMA & CGMA
              </div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Shield className="text-[#0B3C5D]" size={32} />
              </div>
              <div className="text-sm text-gray-500 mb-1">
                Registered
              </div>
              <div
                className="text-lg"
                style={{ color: "#0B3C5D" }}
              >
                HMRC
              </div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Check className="text-[#0B3C5D]" size={32} />
              </div>
              <div className="text-sm text-gray-500 mb-1">
                Fully
              </div>
              <div
                className="text-lg"
                style={{ color: "#0B3C5D" }}
              >
                Insured
              </div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <TrendingUp
                  className="text-[#0B3C5D]"
                  size={32}
                />
              </div>
              <div className="text-sm text-gray-500 mb-1">
                Over
              </div>
              <div
                className="text-lg"
                style={{ color: "#0B3C5D" }}
              >
                25+ Years
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-16">
          <h2
            className="text-5xl text-center mb-16"
            style={{
              fontFamily: "Playfair Display, serif",
              color: "#0B3C5D",
            }}
          >
            Why Choose Shivohum
          </h2>

          <div className="grid grid-cols-4 gap-10 text-center">
            <div>
              <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
                Fixed Monthly Pricing
              </h3>
              <p className="text-gray-600">
                Clear pricing for small businesses with no
                hidden fees.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
                Dedicated Accountant
              </h3>
              <p className="text-gray-600">
                Work directly with an experienced finance
                professional.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
                25+ Years Expertise
              </h3>
              <p className="text-gray-600">
                Corporate-level financial expertise tailored for
                SMEs.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
                HMRC Compliance
              </h3>
              <p className="text-gray-600">
                Accurate filings and tax compliance for your
                business.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section
        id="about"
        className="max-w-[1440px] mx-auto px-16 py-24"
      >
        <div className="grid grid-cols-2 gap-16 items-center">
          <div className="h-[450px]">
            <img
              src={founderImage}
              alt="Founder portrait"
              className="w-full h-full object-cover object-top"
              loading="eager"
              decoding="sync"
            />
          </div>
          <div>
            <h2
              className="text-5xl mb-6"
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#0B3C5D",
              }}
            >
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Shivohum, proudly based in the UK, offers
              specialist accounting and tax services for
              contractors, sole traders, and SMEs.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              We established Shivohum to support small business
              owners who navigate the complexities of HMRC and
              often feel underserved by impersonal,
              "factory-style" accounting firms. Led by a
              CIMA-qualified expert with over 25 years of
              international finance experience, we bring a level
              of precision and strategic insight usually
              reserved for large corporations directly to your
              business.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              We believe in clear, upfront pricing and truly
              personalised support. By combining deep tax
              knowledge with a genuine commitment to your
              success, we ensure you remain fully compliant
              while you focus on what you do best—growing your
              business.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Experience the difference that 25 years of
              UK-based expertise can make for your journey.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-white py-24">
        <div className="max-w-[1440px] mx-auto px-16">
          <h2
            className="text-5xl text-center mb-16"
            style={{
              fontFamily: "Playfair Display, serif",
              color: "#0B3C5D",
            }}
          >
            Our Services
          </h2>
          <div className="grid grid-cols-3 gap-8">
            {/* Self Employed */}
            <div className="bg-white">
              <div className="mb-6">
                <img
                  src={selfEmployedImage}
                  alt="Self Employed accounting services"
                  className="w-full h-[240px] object-cover"
                />
              </div>
              <h3
                className="text-2xl mb-4"
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "#0B3C5D",
                }}
              >
                Self Employed
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our comprehensive self-employed accounting
                package handles all your compliance needs while
                you focus on running your business:
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    Bookkeeping:
                  </span>{" "}
                  Meticulous recording of all income and
                  expenses.
                </li>
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    VAT Returns:
                  </span>{" "}
                  Timely and accurate completion and filing (if
                  applicable).
                </li>
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    Self Assessment Tax Return:
                  </span>{" "}
                  Expert preparation and filing with HMRC.
                </li>
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    Post Year-End Review:
                  </span>{" "}
                  A proactive meeting to optimize your tax
                  position.
                </li>
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    Ongoing Access:
                  </span>{" "}
                  Peace of mind with continuous support from an
                  accountant.
                </li>
              </ul>
            </div>

            {/* Limited Company */}
            <div className="bg-white">
              <div className="mb-6">
                <img
                  src={limitedCompanyImage}
                  alt="Limited Company accounting services"
                  className="w-full h-[240px] object-cover"
                />
              </div>
              <h3
                className="text-2xl mb-4"
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "#0B3C5D",
                }}
              >
                Limited Company
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our full-service package ensures your limited
                company is compliant and strategically managed:
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    Statutory Filings:
                  </span>{" "}
                  Year-end accounts submission to Companies
                  House and HMRC.
                </li>
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    Corporation Tax:
                  </span>{" "}
                  Calculation and submission of all tax returns.
                </li>
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    Compliance:
                  </span>{" "}
                  Annual confirmation statement filing.
                </li>
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    Bookkeeping &amp; VAT:
                  </span>{" "}
                  Ongoing maintenance of financial records and
                  returns.
                </li>
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    Financial Insight:
                  </span>{" "}
                  Quarterly management accounts for proactive
                  decision-making.
                </li>
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    Strategic Support:
                  </span>{" "}
                  Post year-end review meeting and ongoing
                  access to your accountant.
                </li>
              </ul>
            </div>

            {/* Individuals */}
            <div className="bg-white">
              <div className="mb-6">
                <img
                  src={individualsImage}
                  alt="Individual tax services"
                  className="w-full h-[240px] object-cover"
                />
              </div>
              <h3
                className="text-2xl mb-4"
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "#0B3C5D",
                }}
              >
                Individuals
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                We provide essential tax services for
                individuals:
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    Preparation of Self Assessment:
                  </span>{" "}
                  Expert compilation of all necessary financial
                  data.
                </li>
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    HMRC Filing:
                  </span>{" "}
                  Timely and accurate submission of your tax
                  return to HMRC.
                </li>
                <li className="leading-relaxed">
                  <span className="font-semibold text-gray-800">
                    Ongoing Advice:
                  </span>{" "}
                  Continuous access to a professional accountant
                  for peace of mind and support.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="max-w-[1440px] mx-auto px-16 py-24"
      >
        <h2
          className="text-5xl text-center mb-16"
          style={{
            fontFamily: "Playfair Display, serif",
            color: "#0B3C5D",
          }}
        >
          Transparent Pricing
        </h2>
        <div className="grid grid-cols-3 gap-8">
          <div className="border border-gray-200 p-10 text-center">
            <h3
              className="text-2xl mb-4"
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#0B3C5D",
              }}
            >
              Starter
            </h3>
            <div className="mb-6">
              <div
                className="text-5xl mb-2"
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "#0B3C5D",
                }}
              >
                £--
              </div>
              <div className="text-gray-500">per month</div>
            </div>
            <ul className="space-y-3 mb-8 text-left">
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>Basic bookkeeping</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>Annual accounts</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>Self-assessment tax return</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>Email support</span>
              </li>
            </ul>
            <button className="w-full border-2 border-[#0B3C5D] text-[#0B3C5D] px-6 py-3 hover:bg-[#0B3C5D] hover:text-white transition-colors">
              Get Started
            </button>
          </div>

          <div className="border-2 border-[#0B3C5D] p-10 text-center relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#0B3C5D] text-white px-4 py-1 text-sm">
              Most Popular
            </div>
            <h3
              className="text-2xl mb-4"
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#0B3C5D",
              }}
            >
              Growth
            </h3>
            <div className="mb-6">
              <div
                className="text-5xl mb-2"
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "#0B3C5D",
                }}
              >
                £--
              </div>
              <div className="text-gray-500">per month</div>
            </div>
            <ul className="space-y-3 mb-8 text-left">
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>Full bookkeeping service</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>Management accounts</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>Tax planning & returns</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>VAT registration & returns</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>Dedicated accountant</span>
              </li>
            </ul>
            <button className="w-full bg-[#0B3C5D] text-white px-6 py-3 hover:bg-[#094365] transition-colors">
              Get Started
            </button>
          </div>

          <div className="border border-gray-200 p-10 text-center">
            <h3
              className="text-2xl mb-4"
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#0B3C5D",
              }}
            >
              Enterprise
            </h3>
            <div className="mb-6">
              <div
                className="text-5xl mb-2"
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "#0B3C5D",
                }}
              >
                Custom
              </div>
              <div className="text-gray-500">
                tailored to you
              </div>
            </div>
            <ul className="space-y-3 mb-8 text-left">
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>All Growth features</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>Strategic advisory</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>Multi-entity support</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>Payroll management</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <Check
                  size={20}
                  className="text-[#0B3C5D] mt-0.5 flex-shrink-0"
                />
                <span>Priority support</span>
              </li>
            </ul>
            <button className="w-full border-2 border-[#0B3C5D] text-[#0B3C5D] px-6 py-3 hover:bg-[#0B3C5D] hover:text-white transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </section>
      {/* Blog Section */}
      <section id="blog" className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-16">
          <h2
            className="text-5xl text-center mb-16"
            style={{
              fontFamily: "Playfair Display, serif",
              color: "#0B3C5D",
            }}
          >
            Latest Insights
          </h2>

          <div className="grid grid-cols-3 gap-8">
            <a
              href="https://shivohum.co.uk/f/mastering-small-business-accounting-for-success"
              target="_blank"
              className="border p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl mb-2 text-[#0B3C5D]">
                Mastering Small Business Accounting for Success
              </h3>
              <p className="text-gray-600">
                Practical accounting strategies for small
                businesses to improve financial clarity and
                growth.
              </p>
            </a>

            <div className="border p-6">
              <h3 className="text-xl mb-2 text-[#0B3C5D]">
                Top Tax Savings for UK Contractors
              </h3>
              <p className="text-gray-600">
                Understand the key deductions available for
                contractors and freelancers.
              </p>
            </div>

            <div className="border p-6">
              <h3 className="text-xl mb-2 text-[#0B3C5D]">
                HMRC Deadlines Every Business Should Know
              </h3>
              <p className="text-gray-600">
                Stay compliant by tracking important UK tax
                deadlines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {/* <section className="bg-gray-50 py-24">
        <div className="max-w-[1440px] mx-auto px-16">
          <h2
            className="text-5xl text-center mb-16"
            style={{
              fontFamily: "Playfair Display, serif",
              color: "#0B3C5D",
            }}
          >
            Client Testimonials
          </h2>
          <div className="grid grid-cols-2 gap-12">
            <div className="bg-white p-12 border border-gray-100">
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                "Shivohum transformed the way we manage our
                finances. Their proactive approach to tax
                planning saved us thousands, and their team is
                always available when we need advice. Couldn't
                recommend them highly enough."
              </p>
              <div>
                <div
                  className="text-lg"
                  style={{ color: "#0B3C5D" }}
                >
                  Sarah Mitchell
                </div>
                <div className="text-gray-500">
                  Founder, Mitchell & Co.
                </div>
              </div>
            </div>

            <div className="bg-white p-12 border border-gray-100">
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                "As a growing startup, we needed accountants who
                understood our journey. Shivohum provided not
                just financial services, but strategic guidance
                that helped us scale confidently. They're true
                business partners."
              </p>
              <div>
                <div
                  className="text-lg"
                  style={{ color: "#0B3C5D" }}
                >
                  James Peterson
                </div>
                <div className="text-gray-500">
                  CEO, TechFlow Solutions
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Final CTA Section */}
      <section className="bg-[#0B3C5D] py-24">
        <div className="max-w-[1440px] mx-auto px-16 text-center">
          <h2
            className="text-5xl text-white mb-6"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Ready to Take Control of Your Finances?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Schedule a free consultation with our team and
            discover how we can help your business thrive.
          </p>
          <button
            onClick={bookCall}
            className="bg-white text-[#0B3C5D] px-10 py-4 text-lg hover:bg-gray-100 transition-colors"
          >
            Book Your Free Consultation
          </button>
        </div>
      </section>
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-10 w-[500px] rounded-lg">
            <h3 className="text-2xl mb-6 text-[#0B3C5D]">
              Book Your Free Discovery Call
            </h3>

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 mb-4"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border p-3 mb-4"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border p-3 mb-6"
            />

            <button className="bg-[#0B3C5D] text-white px-6 py-3 w-full">
              Request Call
            </button>

            <button
              onClick={closeForm}
              className="mt-4 text-gray-500 text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-100 py-16">
        <div className="max-w-[1440px] mx-auto px-16">
          <div className="grid grid-cols-4 gap-12 mb-12">
            <div>
              <div
                className="text-2xl mb-4"
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "#0B3C5D",
                }}
              >
                Shivohum
              </div>
              <p className="text-gray-600 leading-relaxed">
                Expert Accounting & Tax Solutions for UK Small
                Businesses.
              </p>
            </div>

            <div>
              <h4
                className="text-lg mb-4"
                style={{ color: "#0B3C5D" }}
              >
                Services
              </h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-[#0B3C5D] transition-colors"
                  >
                    Bookkeeping
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-[#0B3C5D] transition-colors"
                  >
                    Tax Planning
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-[#0B3C5D] transition-colors"
                  >
                    Business Advisory
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-[#0B3C5D] transition-colors"
                  >
                    Payroll
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4
                className="text-lg mb-4"
                style={{ color: "#0B3C5D" }}
              >
                Contact
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li>Haywards Heath</li>
                <li>RH161QP, UK</li>
                <li className="pt-2">+447748186559</li>
                <li>ganeshbhatt@shivohum.co.uk</li>
              </ul>
            </div>

            <div>
              <h4
                className="text-lg mb-4"
                style={{ color: "#0B3C5D" }}
              >
                Legal
              </h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-[#0B3C5D] transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-[#0B3C5D] transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-[#0B3C5D] transition-colors"
                  >
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
            © 2026 Shivohum Limited. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}