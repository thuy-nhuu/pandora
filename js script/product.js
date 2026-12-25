// Hàm chính: tải dữ liệu sản phẩm từ file JSON rồi hiển thị lên trang
// Khai báo hàm bất đồng bộ, nhận vào 2 tham số: đường dẫn file JSON (jsonUrl) và id của khung chứa trên HTML (containerId)
export async function renderProductHomepage(jsonUrl, containerId) {
  // Bước 1: Tìm khung chứa trên trang bằng id
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Không tìm thấy element có id="${containerId}"`);
    return;
  }

  // Bước 2: Hiện dòng chữ "đang tải" trong lúc chờ dữ liệu
  container.innerHTML =
    '<p class="status-message">Đang tải danh sách sản phẩm...</p>';

  try {
    // Bước 3: Tải file JSON từ đường dẫn đã truyền vào
    const response = await fetch(jsonUrl);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // Bước 4: Đổi nội dung JSON thành object JavaScript
    const data = await response.json();

    // Lấy mảng sản phẩm. Nếu không có thì dùng mảng rỗng
    const products = data.productList || [];

    // Bước 5: Nếu không có sản phẩm nào thì báo cho người dùng
    if (products.length === 0) {
      container.innerHTML =
        '<p class="status-message">Chưa có sản phẩm nào để hiển thị.</p>';
      return;
    }

    // Bước 6: Với mỗi sản phẩm, tạo một thẻ HTML rồi ghép tất cả lại thành một chuỗi
    const productCardsHTML = products.map(createProductCard).join("");

    // Bước 7: Đưa toàn bộ thẻ sản phẩm vào khung chứa dạng grid row
    container.innerHTML = `<div class="row g-4">${productCardsHTML}</div>`;
  } catch (error) {
    // Nếu có lỗi (sai đường dẫn, không tải được...) thì báo lỗi cho người dùng
    console.error("Lỗi khi hiển thị sản phẩm:", error);
    container.innerHTML =
      '<p class="status-message">Không thể tải dữ liệu. Hãy chạy trang qua Live Server và kiểm tra đường dẫn file JSON.</p>';
  }
}

// Hàm phụ: nhận vào một sản phẩm, trả về đoạn HTML của thẻ sản phẩm đó
function createProductCard(product) {
  // Xuất Badge NEW nếu new: true
  // Đường dẫn đến trang chi tiết, kèm id sản phẩm
  const detailUrl = `detail.html?id=${product.id}`
  const badgeHTML = product.new ? '<span class="product-badge">MỚI</span>' : "";

  // Xử lý danh sách màu sắc (color)
  const color0 = product.color?.[0]
    ? `<span class="color" style="background-color: ${product.color[0].toLowerCase()}"></span>`
    : "";
  const color1 = product.color?.[1]
    ? `<span class="color" style="background-color: ${product.color[1].toLowerCase()}"></span>`
    : "";


  // Format giá tiền
  const formattedPrice =
    new Intl.NumberFormat("vi-VN").format(product.price) + "₫";

  // Lấy ảnh đầu tiên trong mảng image
  const imgUrl =
    Array.isArray(product.image) && product.image.length > 0
      ? product.image[0]
      : "";

  return `
    <div class="col-12 col-sm-6 col-lg-4">
      <a href=${detailUrl} class="product-card text-decoration-none">
        <div class="product-image">
          ${badgeHTML}
          <button type="button" class="wishlist-btn" onclick="event.preventDefault()">
            <span class="material-symbols-outlined">favorite</span>
          </button>
          <img src="${imgUrl}" alt="${product.short_name}" />
        </div>

        <div class="product-info">
          <div class="product-name-price">
            <h2>${product.short_name}</h2>
            <span>${formattedPrice}</span>
          </div>

          <div class="product-colors">
            ${color0} ${color1}
          </div>
        </div>
      </a>
    </div>
  `;
}

// Gọi hàm để chạy (Tải dữ liệu từ 'products.json' và đưa vào id 'productList')
renderProductHomepage("../js script/products.json", "productList");
