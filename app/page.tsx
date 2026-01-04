import Link from "next/link";
import Image from "next/image";

interface Category {
  name: string;
  img: string;
  link: string;
}

export default function Home() {
  const categories: Category[] = [
    { name: "Makeup", img: "https://i.pinimg.com/736x/cc/06/2d/cc062d57a28b8497bb62a004f1cf4a90.jpg", link: "/" },
    { name: "Skincare", img: "https://i.pinimg.com/736x/ac/ce/e6/accee63e024d2e7cf8c1ea41da3ffae7.jpg", link: "/" },
    { name: "Hair Care", img: "https://i.pinimg.com/736x/ee/7e/20/ee7e20a43cdae64d61fa9be87eaaea38.jpg", link: "/" },
    { name: "Fragrance", img: "https://i.pinimg.com/1200x/c6/ca/4c/c6ca4c8962036ba4734e9151cfca70a8.jpg", link: "/" },
    { name: "Bath & Body", img: "https://i.pinimg.com/736x/e4/03/2f/e4032f737375b01753e3728848b445b2.jpg", link: "/" },
    { name: "Nails", img: "https://i.pinimg.com/736x/d1/0f/db/d10fdb4b33863cebb6737015954b0499.jpg", link: "/" },
    { name: "Bridal", img: "https://i.pinimg.com/736x/cd/d0/99/cdd099b5aba270526e2c3cb9a0d5cd07.jpg", link: "/" },
    { name: "Jewellery", img: "https://i.pinimg.com/736x/21/aa/aa/21aaaab38b3ada5a2c8d596a93d36c49.jpg", link: "/" },
  ];

  return (
    <div style={{ backgroundColor: "white", color: "#6b5fa7" }}>

      {/* Categories */}
      <div className="container mt-3 mb-4">
        <div className="d-flex justify-content-center flex-wrap gap-4">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              href={cat.link}
              className="text-center"
              style={{ minWidth: "70px", textDecoration: "none", color: "#6b5fa7" }}
            >
              <Image
                src={cat.img}
                alt={cat.name}
                width={70}
                height={70}
                className="rounded-circle border"
                style={{ objectFit: "cover" }}
              />
              <p style={{ fontSize: "12px", marginTop: "6px" }}>
                {cat.name}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Banner */}
      <Image
        src="https://media6.ppl-media.com/tr:w-1280,c-at_max,pr-true,dpr-2/mediafiles/ecomm/misc/1767379961_web-3.jpg"
        alt="banner"
        width={1280}
        height={400}
        className="w-100"
      />

    </div>
  );
}
