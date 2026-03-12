let baseUrl = "https://vica-post-api.vercel.app/api/posts";


let postModal = document.getElementsByClassName("post-modal")[0];
let tableContent = document.getElementById("table-content");
let titleInput = document.getElementById("nameInput");
let descInput = document.getElementById("descInput");

let addAndEdit = false;
let postId = null;

function rePosts(posts) {
  tableContent.innerHTML = "";
  for (let i = 0; i < posts.length; i++) {           // arreymethod(ForEach) وبصير باستخدام ال //
    let post = posts[i];
    let row = document.createElement("tr");
    row.innerHTML =
      "<td>" + (i + 1) + "</td>" +
      "<td>" + post.title + "</td>" +
      "<td>" + post.description + "</td>" +
      `<td class="table-actions">
          <button onclick="editPost(${post.id})">
            <img src="./assets/imgs/edit.svg" alt="edit-icon" />
          </button>
          <button class="delete-btn" onclick="deletePost(${post.id})">
            <img src="./assets/imgs/trash.svg" alt="delete-icon" />
          </button>
        </td>`;
    tableContent.appendChild(row);
  }
}

async function read() {
  let res = await fetch(baseUrl);
  let data = await res.json();
  rePosts(data);
}

function resetModal() {
  titleInput.value = "";
  descInput.value = "";
  addAndEdit = false;
  postId = null;
}

function togglePostModal(edit = false) {
  if (postModal.classList.contains("post-modal-active")) {
    postModal.classList.remove("post-modal-active");
  } else {
    postModal.classList.add("post-modal-active");
  }
  addAndEdit = edit;
  if (!edit) resetModal();
}

async function createPost(e) {
  e.preventDefault();
  let title = titleInput.value;
  let description = descInput.value;

  let res = await fetch(baseUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: title, description: description }),
  });

  await res.json();
  togglePostModal();
  read();
}

async function editPost(id) {
  let res = await fetch(baseUrl + "/" + id);
  let post = await res.json();
  titleInput.value = post.title;
  descInput.value = post.description;
  postId = id;
  addAndEdit = true;
  togglePostModal(true);
}

async function updatePost(e) {
  e.preventDefault();
  let title = titleInput.value;
  let description = descInput.value;

  let res = await fetch(baseUrl + "/" + postId, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: title, description: description }),
  });

  await res.json();
  togglePostModal();
  read();
}

let postForm = document.querySelector(".post-modal form");
postForm.addEventListener("submit", function (e) {
  if (addAndEdit) {
    updatePost(e);
  } else {
    createPost(e);
  }
});

async function deletePost(id) {
  let res = await fetch(baseUrl + "/" + id, { method: "DELETE" });
  await res.json();
  read();
}

read();