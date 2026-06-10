let products = [
  {
    id: 1,
    name: "Điện thoại iPhone 15",
    category: "Điện thoại",
    price: "24.990.000",
    status: "Còn hàng",
  },
  {
    id: 2,
    name: "Máy tính bảng Samsung Galaxy Tab S9",
    category: "Máy tính bảng",
    price: "18.500.000",
    status: "Còn hàng",
  },
  {
    id: 3,
    name: "Chuột Logitech MX Master 3S",
    category: "Phụ kiện",
    price: "2.490.000",
    status: "Hết hàng",
  },
  {
    id: 4,
    name: "Máy tính xách tay MacBook Air M3",
    category: "Laptop",
    price: "31.990.000",
    status: "Còn hàng",
  },
  {
    id: 5,
    name: "Tai nghe Sony WH-1000XM5",
    category: "Tai nghe",
    price: "7.990.000",
    status: "Còn hàng",
  },
];

function renderProductList() {
  const container = document.getElementById("productListContainer");
  container.innerHTML = "";
  products.forEach((product, index) => {
    let statusBadgeClass =
      product.status === "Còn hàng"
        ? "bg-success-subtle text-success"
        : "bg-danger-subtle text-danger";

    const rowHTML = `
                <tr class="border-top">
                    <td>${index + 1}</td>
                    <td>${product.name}</td>
                    <td>${product.category}</td>
                    <td>${product.price} đ</td>
                    <td>
                        <span class="badge ${statusBadgeClass} rounded-pill px-3 py-2 fw-medium">
                            ${product.status}
                        </span>
                    </td>
                </tr>
            `;
    container.insertAdjacentHTML("beforeend", rowHTML);
  });
}

function addProduct(event) {
  event.preventDefault();
  const newProduct = {
    id: Date.now(),
    name: document.getElementById("productName").value,
    category: document.getElementById("productCategory").value,
    price: document.getElementById("productPrice").value,
    status: document.getElementById("productStatus").value,
  };
  products.push(newProduct);

  renderProductList();
  document.getElementById("productForm").reset();
}

document.addEventListener("DOMContentLoaded", function () {
  const productForm = document.getElementById("productForm");
  if (productForm) {
    productForm.addEventListener("submit", addProduct);
  }

  renderProductList();
});
