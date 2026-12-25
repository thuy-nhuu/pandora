export async function renderProductDetail(jsonUrl, containerId) {
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Không tìm thấy element có id=${containerId}`);
    return;
  }

  // Lấy id từ Url
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    container.innerHTML =
      '<p class="status-message">Không có mã sản phẩm trên đường dẫn.</p>';
    return;
  }

  container.innerHTML =
    '<p class="status-message">Đang tải thông tin sản phẩm...</p>';

  try {
    // Tải file JSON
    const response = await fetch(jsonUrl);
    if (!response.ok) {
      throw new Error(`Không tìm thấy chi tiết sản phẩm`);
    }

    const data = await response.json();
    const products = data.productList;

    // Tìm sản phẩm bằng id
    let product = null;
    for (let i = 0; i < products.length; i++) {
      if (products[i].id === Number(id)) {
        product = products[i];
        break;
      }
    }
    if (!product) {
      container.innerHTML =
        '<p class="status-message">Không tìm thấy sản phẩm.</p>';
      return;
    }

    const otherProducts = [];
    for (let i = 0; i < products.length; i++) {
      if (products[i].id !== product.id) {
        otherProducts.push(products[i]);
      }
    }

    const otherCardsHTML = otherProducts.map(createOtherProductCard).join("");

    document.title = product.short_name;
    container.innerHTML =
      createProductDetail(product) +
      `
      <div class="col-12 col-md-7">
        <a href="../html code/shop.html" class="others">
        Sản phẩm khác<i class="bi bi-arrow-right"></i></a>
        <div class="row g-4">${otherCardsHTML}</div>
      </div>
    `;
  } catch (error) {
    console.error("Lỗi khi hiển thị chi tiết sản phẩm:", error);
    container.innerHTML =
      '<p class="status-message">Không thể tải dữ liệu. Hãy chạy trang qua Live Server hoặc kiểm tra đường dẫn file JSON.</p>';
  }
}

function createProductDetail(product) {
  let newTagHTML = "";
  if (product.new === true) {
    newTagHTML = '<div class="newtag font-label">HÀNG MỚI</div>';
  }

  const img0 = product.image?.[0] || "";
  const img1 = product.image?.[1] || img0;
  const img2 = product.image?.[2] || img0;
  const img3 = product.image?.[3] || img0;

  const formattedPrice =
    new Intl.NumberFormat("vi-VN").format(product.price) + "₫";

  return `<div class="row g-4 g-lg-5">
        <!-- Carousel -->
        
        <div class="col-12 col-md-7 gallery product-detail">
        <a href="../html code/shop.html" class="btn-back">
        <i class="bi bi-arrow-left"></i>
        Quay lại
      </a>
          <div class="main-gallery">
          ${newTagHTML}
            <div
              id="productCarousel"
              class="carousel slide carousel-box"
              data-bs-interval="false"
              data-bs-touch="true"
            >
              <div class="carousel-inner">
                <div class="carousel-item active">
                  <img
                    src="${img0}"
                    class="d-block w-100"
                    alt="Ảnh sản phẩm 1"
                  />
                </div>

                <div class="carousel-item">
                  <img
                    src="${img1}"
                    class="d-block w-100"
                    alt="Ảnh sản phẩm 2"
                  />
                </div>

                <div class="carousel-item">
                  <img
                    src="${img2}"
                    class="d-block w-100"
                    alt="Ảnh sản phẩm 3"
                  />
                </div>

                <div class="carousel-item">
                  <img
                    src="${img3}"
                    class="d-block w-100"
                    alt="Ảnh sản phẩm 4"
                  />
                </div>
              </div>

              <!-- Nút Trượt Trái -->
              <button
                class="carousel-control-prev"
                type="button"
                data-bs-target="#productCarousel"
                data-bs-slide="prev"
              >
                <span class="material-symbols-outlined">chevron_left</span>
              </button>

              <!-- Nút Trượt Phải -->
              <button
                class="carousel-control-next"
                type="button"
                data-bs-target="#productCarousel"
                data-bs-slide="next"
              >
                <span class="material-symbols-outlined">chevron_right</span>
              </button>

            </div>
          </div>

          <!-- Thumbnails -->
          <div class="thumbs">
            <!-- Thumb 1 -->
            <button
              type="button"
              class="thumb active"
              data-bs-target="#productCarousel"
              data-bs-slide-to="0"
            >
              <img
                src="${img0}"
                alt="Ảnh 1"
              />
            </button>

            <!-- Thumb 2 -->
            <button
              type="button"
              class="thumb"
              data-bs-target="#productCarousel"
              data-bs-slide-to="1"
            >
              <img
                src="${img1}"
                alt="Ảnh 2"
              />
            </button>

            <!-- Thumb 3 -->
            <button
              type="button"
              class="thumb"
              data-bs-target="#productCarousel"
              data-bs-slide-to="2"
            >
              <img
                src="${img2}"
                alt="Ảnh 3"
              />
            </button>

            <!-- Thumb 4 -->
            <button
              type="button"
              class="thumb"
              data-bs-target="#productCarousel"
              data-bs-slide-to="3"
            >
              <img
                src="${img3}"
                alt="Ảnh 4"
              />
            </button>
          </div>
        </div>

        <!-- Product Info -->
        <div class="col-12 col-md-5">
          <div class="rating">
            <div class="stars">
              <span class="material-symbols-outlined">star</span>
              <span class="material-symbols-outlined">star</span>
              <span class="material-symbols-outlined">star</span>
              <span class="material-symbols-outlined">star</span>
              <span class="material-symbols-outlined">star</span>
            </div>
            <span class="font-label">(${product.reviews} ĐÁNH GIÁ)</span>
          </div>

          <h1 class="product-title">${product.full_name}</h1>

          <div class="price">${formattedPrice}</div>

          <p class="desc mt-3 mb-4">
            ${product.description}
          </p>

          <!-- Color -->
          <div class="mb-4">
            <div class="font-label mb-2">MÀU SẮC</div>

            <div class="product-colors">
              <span
                class="product-color-dot"
                style="background: ${product.color?.[0] || ""}"
              ></span>
              <span
                class="product-color-dot"
                style="background: ${product.color?.[1] || ""}"
              ></span>
            </div>
          </div>

          <!-- Charm -->
          <div class="charm mb-4">
            <div class="d-flex justify-content-between">
              <span class="font-label">THÊM CHARM NHỎ XINH</span>
              <span style="font-size: 13px">+199,000₫</span>
            </div>

            <p class="mb-0" style="font-size: 13px; color: var(--muted)">
              Tạo dấu ấn cá nhân của riêng bạn.
            </p>

            <div class="charm-options">
              <button class="charm-btn" type="button">🅰️</button>
              <button class="charm-btn" type="button">⭐</button>
              <button class="charm-btn" type="button">⚪</button>
            </div>
          </div>

          <!-- Actions -->
          <div class="actions">
            <div class="qty">
              <button id="minus" type="button">
                <span class="material-symbols-outlined">remove</span>
              </button>

              <input id="quantity" type="number" min="1" max="99" value="1" />

              <button id="plus" type="button">
                <span class="material-symbols-outlined">add</span>
              </button>
            </div>

            <button id="cart" class="cart" type="button">
              THÊM VÀO GIỎ
              <span class="material-symbols-outlined">shopping_bag</span>
            </button>

            <button id="fav" class="fav" type="button">
              <span class="material-symbols-outlined">favorite</span>
            </button>
          </div>

          <!-- Accordion -->
          <div class="accordion mt-4" id="info">
            <!-- Mục 1: Chất liệu & Kích thước -->
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button collapsed w-100 d-flex justify-content-between align-items-center"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#a1"
                  aria-expanded="true"
                  aria-controls="a1"
                >
                  <span>Chất liệu & Kích thước</span>
                  <span class="material-symbols-outlined arrow"
                    >keyboard_arrow_down</span
                  >
                </button>
              </h2>
              <div
                id="a1"
                class="accordion-collapse collapse"
                data-bs-parent="#info"
              >
                <div class="accordion-body">
                  <ul>
                    <li>${product.material}</li>
                    <li>${product.size}</li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- Mục 2: Giao hàng & Đổi trả -->
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button collapsed w-100 d-flex justify-content-between align-items-center"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#a2"
                  aria-expanded="false"
                  aria-controls="a2"
                >
                  <span>Giao hàng & Đổi trả</span>
                  <span class="material-symbols-outlined arrow"
                    >keyboard_arrow_down</span
                  >
                </button>
              </h2>
              <div
                id="a2"
                class="accordion-collapse collapse"
                data-bs-parent="#info"
              >
                <div class="accordion-body">
                  ${product.exchanges}
                </div>
              </div>
            </div>

            <!-- Mục 3: Bảo quản phụ kiện -->
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button collapsed w-100 d-flex justify-content-between align-items-center"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#a3"
                  aria-expanded="false"
                  aria-controls="a3"
                >
                  <span>Bảo quản phụ kiện</span>
                  <span class="material-symbols-outlined arrow"
                    >keyboard_arrow_down</span
                  >
                </button>
              </h2>
              <div
                id="a3"
                class="accordion-collapse collapse"
                data-bs-parent="#info"
              >
                <div class="accordion-body">
                  ${product.care}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`;
}

function createOtherProductCard(product) {
  const detailUrl = `detail.html?id=${product.id}`;
  const imgUrl = product.image[0] || "";

  return `
    <div class="col-12 col-sm-6 col-lg-4">
      <a href=${detailUrl} class="product-card text-decoration-none">
        <div class="product-image">
          <img src="${imgUrl}" alt="${product.short_name}" />
        </div>

        <div class="product-info">
          <div class="product-name-price">
            <h2>${product.short_name}</h2>
          </div>
        </div>
      </a>
    </div>
  `;
}
