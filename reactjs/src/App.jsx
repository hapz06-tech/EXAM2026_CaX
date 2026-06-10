import { useState } from "react";
import "./App.css";

function App() {
  return (
    <>
      <div class="container-fluid max-w-7xl mx-auto">
        <div class="bg-custom-blue text-white p-4 rounded-3 shadow-sm mb-4">
          <h2 class="fw-bold mb-2">Quản lý danh sách sản phẩm</h2>
          <p class="mb-0 text-white-50">
            Giao diện nhập liệu và hiển thị danh sách sản phẩm một cách trực
            quan, rõ ràng
          </p>
        </div>
        <div class="row g-4">
          <div class="col-lg-4">
            <div class="card border-0 shadow-sm rounded-4 h-100">
              <div class="card-body p-4">
                <h5 class="fw-bold mb-1">Thêm sản phẩm mới</h5>
                <p class="text-muted small mb-4">
                  Nhập đầy đủ thông tin để thêm sản phẩm vào danh sách.
                </p>

                <form>
                  <div class="mb-3">
                    <label class="form-label">Tên sản phẩm</label>
                    <input
                      type="text"
                      id="productName"
                      class="form-control"
                      placeholder="Nhập tên sản phẩm"
                    />
                  </div>

                  <div class="mb-3">
                    <label class="form-label">Danh mục</label>
                    <select id="productCategory" class="form-select">
                      <option selected>-- Chọn danh mục --</option>
                      <option value="1">Điện thoại</option>
                      <option value="2">Máy tính bảng</option>
                      <option value="3">Phụ kiện</option>
                      <option value="4">Laptop</option>
                      <option value="5">Tai nghe</option>
                    </select>
                  </div>

                  <div class="mb-3">
                    <label class="form-label">Giá</label>
                    <input
                      type="text"
                      id="productPrice"
                      class="form-control"
                      placeholder="Nhập giá"
                    />
                  </div>

                  <div class="mb-4">
                    <label class="form-label">Trạng thái còn hàng</label>
                    <select class="form-select" id="productStatus">
                      <option selected>Còn hàng</option>
                      <option value="het">Hết hàng</option>
                    </select>
                  </div>

                  <div class="d-flex gap-2">
                    <button
                      type="submit"
                      class="btn btn-custom-blue flex-grow-1 py-2 fw-semibold"
                    >
                      Thêm sản phẩm
                    </button>
                    <button type="reset" class="btn btn-outline-secondary py-2">
                      Làm mới form
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div class="col-lg-8">
            <div class="card border-0 shadow-sm rounded-4 h-100">
              <div class="card-body p-4">
                <h5 class="fw-bold mb-1">Danh sách sản phẩm</h5>
                <p class="text-muted small mb-4">
                  Danh sách sản phẩm mẫu được hiển thị từ dữ liệu hệ thống.
                </p>

                <div class="table-responsive">
                  <table class="table table-borderless align-middle border-top">
                    <thead>
                      <tr class="text-uppercase">
                        <th scope="col" width="5%">
                          STT
                        </th>
                        <th scope="col" width="35%">
                          TÊN SẢN PHẨM
                        </th>
                        <th scope="col" width="20%">
                          DANH MỤC
                        </th>
                        <th scope="col" width="20%">
                          GIÁ
                        </th>
                        <th scope="col" width="20%">
                          TRẠNG THÁI
                        </th>
                      </tr>
                    </thead>
                    <tbody id="productListContainer" class="border-top">
                      <tr>
                        <td>1</td>
                        <td>Điện thoại iPhone 15</td>
                        <td>Điện thoại</td>
                        <td>24.990.000 đ</td>
                        <td>
                          <span class="badge bg-success-subtle text-success rounded-pill px-3 py-2 fw-medium">
                            Còn hàng
                          </span>
                        </td>
                      </tr>
                      <tr class="border-top">
                        <td>2</td>
                        <td>Máy tính bảng Samsung Galaxy Tab S9</td>
                        <td>Máy tính bảng</td>
                        <td>18.500.000 đ</td>
                        <td>
                          <span class="badge bg-success-subtle text-success rounded-pill px-3 py-2 fw-medium">
                            Còn hàng
                          </span>
                        </td>
                      </tr>
                      <tr class="border-top">
                        <td>3</td>
                        <td>Chuột Logitech MX Master 3S</td>
                        <td>Phụ kiện</td>
                        <td>2.490.000 đ</td>
                        <td>
                          <span class="badge bg-danger-subtle text-danger rounded-pill px-3 py-2 fw-medium">
                            Hết hàng
                          </span>
                        </td>
                      </tr>
                      <tr class="border-top">
                        <td>4</td>
                        <td>Máy tính xách tay MacBook Air M3</td>
                        <td>Laptop</td>
                        <td>31.990.000 đ</td>
                        <td>
                          <span class="badge bg-success-subtle text-success rounded-pill px-3 py-2 fw-medium">
                            Còn hàng
                          </span>
                        </td>
                      </tr>
                      <tr class="border-top">
                        <td>5</td>
                        <td>Tai nghe Sony WH-1000XM5</td>
                        <td>Tai nghe</td>
                        <td>7.990.000 đ</td>
                        <td>
                          <span class="badge bg-success-subtle text-success rounded-pill px-3 py-2 fw-medium">
                            Còn hàng
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
