import {
  cardClicked, //
  createAccount, //
  userLogin, //
  userLoggedin,
  userLoggedout, //
  createNewPost, //
  editPost,
  putDataPost,
  deletePost,
  setEvents,
} from "./global.js";
let loading = document.querySelector(".loading");

setEvents();
if (localStorage.getItem("token")) {
  document.querySelector(".add-comment").classList.remove("d-none");
}

document.addEventListener("DOMContentLoaded", () => {
  getPost();
  document.querySelector(
    ".post-view .container .add-comment .form button"
  ).onclick = () => {
    addComment();
  };
});

function getPost() {
  loading.classList.toggle("d-none");
  let postId = localStorage.getItem("postId");
  let post = axios.get(`https://tarmeezacademy.com/api/v1/posts/${postId}`);
  post
    .then((res) => {
      postDetails(res.data.data);
    })
    .finally(() => {
      loading.classList.toggle("d-none");
    });
}

let comments = document.createElement("div");
comments.className = "comments card-footer pt-3 pb-3 fs-6";

function postDetails(postData) {
  let userData = postData.author;
  let profile_image = userData.profile_image;
  let img = postData.image;
  if (Object.keys(userData.profile_image).length === 0) {
    profile_image =
      "data:image/png;base64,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";
  }
  if (Object.keys(postData.image).length === 0) {
    img = "./images/Unknown_person.jpg";
  }
  postData.title = postData.title === null ? "" : postData.title;

  let deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-danger delete-btn d-none";
  deleteBtn.textContent = "Delete";

  let editBtn = document.createElement("button");
  editBtn.className = "btn btn-secondary edit-btn d-none";
  editBtn.textContent = "Edit";
  editBtn.setAttribute("data-bs-toggle", "modal");
  editBtn.setAttribute("data-bs-target", "#edit-post");

  let post = document.querySelector(".post-view .container");
  let card = document.querySelector(".post-view .container .card");
  card.innerHTML = `
                <div class="card-header d-flex align-items-center">
                    <img class="img-fluid rounded-pill me-4" style="width:30px;height:30px;" src="${profile_image}" alt="">
                    <span class="fw-bold">${userData.username}</span>
                </div>
                <div class="card-body">
                        <img class="card-img-top mb-4" src="${img}" alt="error" style="height:400px;">
                <span class="my-2 text-black-50">${postData.created_at}</span>      
                <h5 class="card-title">${postData.title}</h5>
                <p class="card-text">${postData.body}</p>
                </div>
                <div class="card-footer pt-3 pb-3 fs-6">
                        <i class="fa-solid fa-comment"></i>
                        <span class="comment-number">(${postData.comments_count})</span>
                        <span>comments</span>
                </div>  

    `;
  if (postData.comments.length > 0) {
    showComments(postData.comments);
    card.append(comments);
  }
  post.prepend(card);
  post.prepend(deleteBtn, editBtn);
  document
    .querySelector(".post-view .container .edit-btn")
    .addEventListener("click", () => {
      editPost("post-view", post, postData.id);
    });
  document
    .querySelector(".post-view .container .delete-btn")
    .addEventListener("click", () => {
      deletePost(postData.id);
    });

  if (localStorage.getItem("token")) {
    if (userData.id === JSON.parse(localStorage.getItem("user")).id) {
      post.querySelector(".edit-btn").classList.remove("d-none");
      post.querySelector(".delete-btn").classList.remove("d-none");
    }
  }

  if (Object.keys(postData.image).length === 0) {
    post.querySelector(".card-body img").classList.add("d-none");
  }
  cardClicked(post, userData, postData.id);
}

function showComments(data) {
  for (let c of data) {
    let profile_image = c.author.profile_image;
    if (Object.keys(c.author.profile_image).length === 0) {
      profile_image = "./images/Unknown_person.jpg";
    }
    let comment = document.createElement("div");
    comment.className = "comment p-2 mt-2 border-top d-flex align-items-center";
    comment.innerHTML = `
                    <div class="image d-flex align-items-center mb-2">
                        <img class="img-fluid rounded-pill me-2" style="width:30px;height:30px;" src="${profile_image}" alt="">
                    </div>
                    <div class="body p-2 rounded-3">
                            <span class="fw-bold">${c.author.username}</span>
                            <p class="card-text">${c.body}</p>
                    </div>
        `;
    comments.prepend(comment);
  }
}

function addComment() {
  let comment = document.querySelector(
    ".post-view .container .add-comment .form input"
  ).value;
  let id = localStorage.getItem("postId");
  loading.classList.toggle("d-none");
  axios
    .post(
      `https://tarmeezacademy.com/api/v1/posts/${id}/comments`,
      {
        body: comment,
      },
      {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    )
    .then((res) => {
      location.reload();
    })
    .catch((error) => {
      document.querySelector(".post-view small").innerHTML = `${error}`;
    })
    .finally(() => {
      loading.classList.toggle("d-none");
    });
}
