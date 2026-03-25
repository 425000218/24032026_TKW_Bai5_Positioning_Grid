// Dữ liệu sinh viên mở rộng cho minh họa phân trang
const studentsData = [
  { name: 'Nguyễn Minh Anh', mssv: 'SV001', class: '10A1', progress: '82%', status: 'progress' },
  { name: 'Trần Quốc Bảo', mssv: 'SV002', class: '11B2', progress: '74%', status: 'progress' },
  { name: 'Lê Thu Hà', mssv: 'SV003', class: '12C3', progress: '100%', status: 'completed' },
  { name: 'Phạm Gia Huy', mssv: 'SV004', class: '11A4', progress: '79%', status: 'progress' },
  { name: 'Đỗ Khánh Linh', mssv: 'SV005', class: '10B2', progress: '100%', status: 'completed' },
  { name: 'Hoàng Tuấn Anhh', mssv: 'SV006', class: '11C1', progress: '88%', status: 'progress' },
  { name: 'Võ Thị Bảo Ngọc', mssv: 'SV007', class: '12A2', progress: '95%', status: 'completed' },
  { name: 'Ngô Văn Chiến', mssv: 'SV008', class: '10C3', progress: '71%', status: 'progress' },
  { name: 'Phan Minh Đức', mssv: 'SV009', class: '11B3', progress: '100%', status: 'completed' },
  { name: 'Bùi Thị Hạnh', mssv: 'SV010', class: '12B1', progress: '92%', status: 'progress' },
  { name: 'Trương Quang Huy', mssv: 'SV011', class: '10A2', progress: '76%', status: 'progress' },
  { name: 'Nguyễn Thị Liễu', mssv: 'SV012', class: '11A3', progress: '100%', status: 'completed' },
];

// Biến lưu trữ trạng thái lọc, tìm kiếm, sắp xếp
let tableState = {
  filteredData: [...studentsData], // Dữ liệu đã lọc
  currentPage: 1, // Trang hiện tại
  pageSize: 5, // Số hàng mỗi trang
  searchTerm: '', // Từ tìm kiếm
  statusFilter: 'all', // Lọc trạng thái
  sortColumn: '', // Cột sắp xếp
  sortDirection: 'asc', // Hướng sắp xếp
};

// Hàm khởi tạo bảng khi trang tải
document.addEventListener('DOMContentLoaded', () => {
  // Nạp dữ liệu từ HTML hiện có vào mảng nếu cần
  initializeTable();
  // Gắn sự kiện cho các controls
  attachEventListeners();
  // Hiển thị trang đầu tiên
  renderTable();
});

// Hàm khởi tạo bảng
function initializeTable() {
  // Tìm phần tử bảng
  const tbody = document.querySelector('.student-table tbody');
  if (tbody) {
    // Xóa các hàng dữ liệu cũ, giữ lại header
    tbody.innerHTML = '';
    // Nạp dữ liệu từ mảng vào bảng
    renderTable();
  }
}

// Hàm gắn sự kiện cho các control
function attachEventListeners() {
  // Sự kiện tìm kiếm - khi người dùng nhập vào ô tìm kiếm
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      tableState.searchTerm = e.target.value.toLowerCase();
      tableState.currentPage = 1; // Quay lại trang 1
      applyFiltersAndSort();
      renderTable();
    });
  }

  // Sự kiện lọc - khi người dùng chọn trạng thái
  const filterSelect = document.getElementById('filterStatus');
  if (filterSelect) {
    filterSelect.addEventListener('change', (e) => {
      tableState.statusFilter = e.target.value;
      tableState.currentPage = 1; // Quay lại trang 1
      applyFiltersAndSort();
      renderTable();
    });
  }

  // Sự kiện phân trang - khi người dùng chọn số hàng trên trang
  const pageSizeSelect = document.getElementById('pageSize');
  if (pageSizeSelect) {
    pageSizeSelect.addEventListener('change', (e) => {
      tableState.pageSize = parseInt(e.target.value);
      tableState.currentPage = 1; // Quay lại trang 1
      renderTable();
    });
  }

  // Sự kiện sắp xếp - khi người dùng bấm vào header
  const headers = document.querySelectorAll('.student-table thead th');
  headers.forEach((header, index) => {
    header.style.cursor = 'pointer';
    header.addEventListener('click', () => {
      const columns = ['name', 'mssv', 'class', 'progress', 'status'];
      const columnName = columns[index];
      // Nếu bấm cùng cột, đảo chiều sắp xếp; nếu khác cột, bắt đầu sắp xếp từ A-Z
      if (tableState.sortColumn === columnName) {
        tableState.sortDirection = tableState.sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        tableState.sortColumn = columnName;
        tableState.sortDirection = 'asc';
      }
      tableState.currentPage = 1; // Quay lại trang 1
      applyFiltersAndSort();
      renderTable();
      updateSortIndicators();
    });
  });
}

// Hàm áp dụng lọc, tìm kiếm, sắp xếp
function applyFiltersAndSort() {
  // Bước 1: Áp dụng tìm kiếm
  let filtered = studentsData.filter((student) => {
    const matchSearch =
      student.name.toLowerCase().includes(tableState.searchTerm) ||
      student.mssv.toLowerCase().includes(tableState.searchTerm);
    return matchSearch;
  });

  // Bước 2: Áp dụng lọc trạng thái
  if (tableState.statusFilter !== 'all') {
    filtered = filtered.filter((student) => student.status === tableState.statusFilter);
  }

  // Bước 3: Áp dụng sắp xếp
  if (tableState.sortColumn) {
    filtered.sort((a, b) => {
      let aValue, bValue;

      // Lấy giá trị để sắp xếp dựa trên cột được chọn
      if (tableState.sortColumn === 'name') {
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
      } else if (tableState.sortColumn === 'mssv') {
        aValue = a.mssv;
        bValue = b.mssv;
      } else if (tableState.sortColumn === 'class') {
        aValue = a.class;
        bValue = b.class;
      } else if (tableState.sortColumn === 'progress') {
        aValue = parseInt(a.progress);
        bValue = parseInt(b.progress);
      } else if (tableState.sortColumn === 'status') {
        aValue = a.status;
        bValue = b.status;
      }

      // So sánh và sắp xếp
      if (aValue < bValue) return tableState.sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return tableState.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  // Cập nhật dữ liệu đã lọc trong trạng thái
  tableState.filteredData = filtered;
}

// Hàm render lại bảng dữ liệu
function renderTable() {
  const tbody = document.querySelector('.student-table tbody');
  if (!tbody) return;

  // Xóa tất cả các hàng hiện tại
  tbody.innerHTML = '';

  // Tính toán phân trang
  const totalItems = tableState.filteredData.length;
  const totalPages = Math.ceil(totalItems / tableState.pageSize);
  const startIndex = (tableState.currentPage - 1) * tableState.pageSize;
  const endIndex = Math.min(startIndex + tableState.pageSize, totalItems);

  // Lấy dữ liệu cho trang hiện tại
  const pageData = tableState.filteredData.slice(startIndex, endIndex);

  // Nếu không có dữ liệu, hiển thị thông báo
  if (pageData.length === 0) {
    const row = document.createElement('tr');
    row.innerHTML = '<td colspan="5" style="text-align: center; color: #6b7280;">Không tìm thấy dữ liệu phù hợp</td>';
    tbody.appendChild(row);
    updatePaginationInfo(0, 0, 0);
    renderPaginationControls(0);
    return;
  }

  // Tạo các hàng dữ liệu
  pageData.forEach((student) => {
    const row = document.createElement('tr');
    const statusText = student.status === 'completed' ? 'Hoàn thành' : 'Đang học';
    const statusClass = student.status === 'completed' ? 'completed' : 'progress';

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.mssv}</td>
      <td>${student.class}</td>
      <td>${student.progress}</td>
      <td><span class="status-badge ${statusClass}">${statusText}</span></td>
    `;
    tbody.appendChild(row);
  });

  // Cập nhật thông tin phân trang
  updatePaginationInfo(totalItems, tableState.currentPage, totalPages);
  // Render các nút phân trang
  renderPaginationControls(totalPages);
}

// Hàm cập nhật thông tin hiển thị phân trang
function updatePaginationInfo(total, current, pages) {
  const infoElement = document.getElementById('paginationInfo');
  if (infoElement) {
    if (total === 0) {
      infoElement.textContent = 'Không có dữ liệu';
    } else {
      const startItem = (current - 1) * tableState.pageSize + 1;
      const endItem = Math.min(current * tableState.pageSize, total);
      infoElement.textContent = `Hiển thị ${startItem}-${endItem} trên ${total} mục | Trang ${current}/${pages}`;
    }
  }
}

// Hàm render các nút phân trang
function renderPaginationControls(totalPages) {
  const container = document.getElementById('paginationControls');
  if (!container) return;

  container.innerHTML = '';

  // Nút "Trang trước"
  if (tableState.currentPage > 1) {
    const prevBtn = document.createElement('button');
    prevBtn.textContent = '← Trước';
    prevBtn.className = 'pagination-btn';
    prevBtn.addEventListener('click', () => {
      tableState.currentPage--;
      renderTable();
    });
    container.appendChild(prevBtn);
  }

  // Nút số trang (hiển thị tối đa 5 nút)
  const maxButtons = 5;
  let startPage = Math.max(1, tableState.currentPage - Math.floor(maxButtons / 2));
  let endPage = Math.min(totalPages, startPage + maxButtons - 1);

  if (endPage - startPage < maxButtons - 1) {
    startPage = Math.max(1, endPage - maxButtons + 1);
  }

  // Nút "Trang đầu" nếu không hiển thị trang 1
  if (startPage > 1) {
    const firstBtn = document.createElement('button');
    firstBtn.textContent = '1';
    firstBtn.className = 'pagination-btn';
    firstBtn.addEventListener('click', () => {
      tableState.currentPage = 1;
      renderTable();
    });
    container.appendChild(firstBtn);

    if (startPage > 2) {
      const dots = document.createElement('span');
      dots.textContent = '...';
      dots.style.padding = '10px 8px';
      container.appendChild(dots);
    }
  }

  // Các nút số trang
  for (let i = startPage; i <= endPage; i++) {
    const btn = document.createElement('button');
    btn.textContent = i;
    btn.className = 'pagination-btn' + (i === tableState.currentPage ? ' active' : '');
    btn.addEventListener('click', () => {
      tableState.currentPage = i;
      renderTable();
    });
    container.appendChild(btn);
  }

  // Nút "Trang cuối" nếu không hiển thị trang cuối
  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      const dots = document.createElement('span');
      dots.textContent = '...';
      dots.style.padding = '10px 8px';
      container.appendChild(dots);
    }

    const lastBtn = document.createElement('button');
    lastBtn.textContent = totalPages;
    lastBtn.className = 'pagination-btn';
    lastBtn.addEventListener('click', () => {
      tableState.currentPage = totalPages;
      renderTable();
    });
    container.appendChild(lastBtn);
  }

  // Nút "Trang sau"
  if (tableState.currentPage < totalPages) {
    const nextBtn = document.createElement('button');
    nextBtn.textContent = 'Sau →';
    nextBtn.className = 'pagination-btn';
    nextBtn.addEventListener('click', () => {
      tableState.currentPage++;
      renderTable();
    });
    container.appendChild(nextBtn);
  }
}

// Hàm cập nhật chỉ báo sắp xếp trên header
function updateSortIndicators() {
  const headers = document.querySelectorAll('.student-table thead th');
  headers.forEach((header, index) => {
    const columns = ['name', 'mssv', 'class', 'progress', 'status'];
    const columnName = columns[index];

    // Xóa tất cả các ký hiệu cũ
    header.textContent = header.textContent.replace(/\s*[\↑↓]\s*$/g, '');

    // Thêm ký hiệu nếu cột này đang được sắp xếp
    if (tableState.sortColumn === columnName) {
      const arrow = tableState.sortDirection === 'asc' ? '↑' : '↓';
      header.textContent += ` ${arrow}`;
    }
  });
}
