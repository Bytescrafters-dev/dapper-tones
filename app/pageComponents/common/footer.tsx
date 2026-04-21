import Image from "next/image";
import Link from "next/link";

const Footer = () => (
  <footer className="bg-white text-black py-10  relative shadow-md border-t">
    <div className="max-w-6xl mx-auto px-4">
      <div className="flex flex-col md:flex-row  justify-between items-center md:items-start mb-5 md:mb-0">
        <div className="flex flex-col items-center space-x-2 mb-5">
          <div className="w-fit m-auto">
            <Image
              src={"/DapperTonesLogo.png"}
              alt="Logo"
              width={300}
              height={100}
            />
          </div>
        </div>
        <div className="flex flex-col gap-1 items-center md:items-start mb-5">
          <Link href="/about-us">About Us</Link>
          <Link href="/contact-us">Contact Us</Link>
          <Link href="/our-services">Our Services</Link>
        </div>
        <div>
          <div className="mb-5 flex flex-col items-center md:items-start">
            <p className="mb-2 text-xl">Contact Us</p>
            <div className="flex flex-col items-center md:items-start text-sm">
              <div>+94 766 730 520</div>
              <div>dappertonesclothing@gmail.com</div>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-start md:mb-5">
            <p className="mb-2 text-xl">Get in touch</p>
            <div className="flex justify-center space-x-4">
              <Link href="#">
                <Image
                  src={"/facebookIcon.png"}
                  alt="Facebook"
                  width={24}
                  height={24}
                />
              </Link>
              <Link href="#">
                <Image
                  src={"/instagramIcon.png"}
                  alt="Instagram"
                  width={24}
                  height={24}
                />
              </Link>
              <Link href="#">
                <Image
                  src={"/linkedinIcon.png"}
                  alt="LinkedIn"
                  width={24}
                  height={24}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="border-t border-gray-700 text-center text-sm py-4 h-6">
      Powered by{" "}
      <a
        href="https://bytescrafters.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="font-semibold">Bytecrafters</span>
      </a>
    </div>
  </footer>
);

export default Footer;
