import Link from "next/link";

export default function Home() {
  const categories = [
    { name: "Makeup", img: "https://i.pinimg.com/736x/cc/06/2d/cc062d57a28b8497bb62a004f1cf4a90.jpg", link: "/" },
    { name: "Skincare", img: "https://i.pinimg.com/736x/ac/ce/e6/accee63e024d2e7cf8c1ea41da3ffae7.jpg", link: "/" },
    { name: "Hair Care", img: "https://i.pinimg.com/736x/ee/7e/20/ee7e20a43cdae64d61fa9be87eaaea38.jpg", link: "/" },
    { name: "Fragrance", img: "https://i.pinimg.com/1200x/c6/ca/4c/c6ca4c8962036ba4734e9151cfca70a8.jpg", link: "/" },
    { name: "Bath & Body", img: "https://i.pinimg.com/736x/e4/03/2f/e4032f737375b01753e3728848b445b2.jpg", link: "/" },
    { name: "Nails", img: "https://i.pinimg.com/736x/d1/0f/db/d10fdb4b33863cebb6737015954b0499.jpg", link: "/" },
    { name: "Bridal", img: "https://i.pinimg.com/736x/cd/d0/99/cdd099b5aba270526e2c3cb9a0d5cd07.jpg", link: "/" },
    { name: "Jwellery", img: "https://i.pinimg.com/736x/21/aa/aa/21aaaab38b3ada5a2c8d596a93d36c49.jpg", link: "/" },
  ];

  return (
    <div style={{ marginTop: "0px", backgroundColor: "white", color: "#6b5fa7" }}> {/* 🌸 Set default text color */}

      {/* Categories — Centered */}
      <div className="container mt-3 mb-4">
        <div className="d-flex justify-content-center flex-wrap gap-4">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              href={cat.link}
              className="text-center"
              style={{ minWidth: "70px", textDecoration: "none", color: "#6b5fa7" }} // ❌ No underline, color lavender
            >
              <img
                src={cat.img}
                alt={cat.name}
                className="rounded-circle border"
                style={{ width: "70px", height: "70px", objectFit: "cover" }}
              />
              <p style={{ fontSize: "12px", marginTop: "6px", color: "#6b5fa7" }}>
                {cat.name}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Carousel / Banner */}
      <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://media6.ppl-media.com/tr:w-1280,c-at_max,pr-true,dpr-2/mediafiles/ecomm/misc/1767379961_web-3.jpg"
              className="d-block w-100"
              alt="banner1"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://media6.ppl-media.com/tr:w-1280,c-at_max,pr-true,dpr-2/mediafiles/ecomm/misc/1767096839_lakem-makeup-eyeconic-_2596x836.jpeg"
              className="d-block w-100"
              alt="banner2"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://media6.ppl-media.com/tr:w-1280,c-at_max,pr-true,dpr-2/mediafiles/ecomm/misc/1767096839_lakem-makeup-eyeconic-_2596x836.jpeg"
              className="d-block w-100"
              alt="banner3"
            />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleAutoplaying"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleAutoplaying"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* Special Offers */}
      <div className="container mt-5 mb-5">
        <h2 className="mb-4" style={{ color: "#6b5fa7" }}>Special Offers</h2>
        <div className="row">
          <div className="col-md-3">
            <div className="card shadow-sm">
              <img
                src="https://media6.ppl-media.com/tr:dpr-2/mediafiles/ecomm/misc/1767277308_swiss-beauty_900x1318.jpeg"
                className="card-img-top"
                alt="electronics"
              />
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm">
              <img
                src="https://media6.ppl-media.com/tr:dpr-2/mediafiles/ecomm/misc/1767163229_plum_900x1318.jpeg"
                className="card-img-top"
                alt="electronics"
              />
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm">
              <img
                src="https://media6.ppl-media.com/tr:dpr-2/mediafiles/ecomm/misc/1767163218_lakme-skincare_900x1318.jpeg"
                className="card-img-top"
                alt="electronics"
              />
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm">
              <img
                src="https://media6.ppl-media.com/tr:dpr-2/mediafiles/ecomm/misc/1767171821_dot-and-key_900x1318-copy.jpeg"
                className="card-img-top"
                alt="electronics"
              />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
