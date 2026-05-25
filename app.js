// Feature: xoa task
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMsg = document.getElementById("emptyMsg");

// Cập nhật hiển thị thông báo rỗng
function updateEmptyMsg() {
  if (taskList.children.length === 0) {
    emptyMsg.classList.remove("hidden");
  } else {
    emptyMsg.classList.add("hidden");
  }
}

// Thêm công việc mới
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    taskInput.focus();
    return;
  }

  // Tạo phần tử <li>
  const li = document.createElement("li");

  // Tạo span chứa nội dung công việc
  const span = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = taskText;

  // Tạo nút xóa
  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-btn");
  deleteBtn.textContent = "✕";
  deleteBtn.title = "Xóa công việc";

  // Sự kiện xóa task
  deleteBtn.addEventListener("click", function () {
    li.remove();
    updateEmptyMsg();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // Xóa nội dung input sau khi thêm
  taskInput.value = "";
  taskInput.focus();

  updateEmptyMsg();
}

// Sự kiện nhấn nút "Thêm"
addBtn.addEventListener("click", addTask);

// Sự kiện nhấn Enter trong input
taskInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

// Khởi tạo trạng thái ban đầu
updateEmptyMsg();
