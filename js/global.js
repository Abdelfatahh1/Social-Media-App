function showPosts(
  image,
  title,
  body,
  created_at,
  comments_count,
  id,
  author,
  check
) {
  let profile_image = author.profile_image;
  let img = image;
  if (Object.keys(author.profile_image).length === 0) {
    profile_image =
      "data:image/png;base64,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";
  }
  if (Object.keys(image).length === 0) {
    img = "./images/Unknown_person.jpg";
  }
  title = title === null ? "" : title;
  let post = document.createElement("article");
  post.className = "post shadow mb-5";
  post.innerHTML = `
        <button class="btn btn-danger delete-btn d-none">Delete</button>
        <button class="btn btn-secondary edit-btn d-none" data-bs-toggle="modal" data-bs-target="#edit-post">Edit</button>
        <div class="card">
            <div class="card-header">
                <div class="header d-flex align-items-center" style="width:fit-content">
                    <img class="img-fluid rounded-pill me-4" style="width:30px;height:30px;" src="${profile_image}" alt="">
                    <span class="fw-bold">${author.username}</span>      
                </div>
            </div>
            <div class="card-body">
                    <img class="card-img-top mb-4" src="${img}" alt="error" style="height:400px;">
              <span class="my-2 text-black-50">${created_at}</span>      
              <h5 class="card-title">${title}</h5>
              <p class="card-text">${body}</p>
            </div>
            <div class="card-footer pt-3 pb-3 fs-6">
                    <i class="fa-solid fa-comment"></i>
                    <span class="comment-number">(${comments_count})</span>
                    <span>comments</span>
            </div>
          </div>        
`;

  if (localStorage.getItem("token")) {
    if (author.id === JSON.parse(localStorage.getItem("user")).id) {
      post.querySelector(".edit-btn").classList.remove("d-none");
      post.querySelector(".delete-btn").classList.remove("d-none");
    }
  }

  if (check === "home") {
    document.querySelector(".posts .container").append(post);
  } else {
    document.querySelector(".posts .container").prepend(post);
  }

  post.querySelector(".edit-btn").onclick = () => {
    editPost("posts", post, id);
  };
  post.querySelector(".delete-btn").onclick = () => {
    deletePost(id);
  };

  if (Object.keys(image).length === 0) {
    post.querySelector(".card-body img").classList.add("d-none");
  }

  cardClicked(post, author, id);
}
let loading = document.querySelector(".loading");

function cardClicked(post, author, postId) {
  post.querySelector(".card").onclick = function (event) {
    localStorage.setItem("currentUserProfile", author.id);
    localStorage.setItem("postId", postId);
    // localStorage.setItem("userId",author.id);
    if (event.target.classList.contains("card-header")) {
      location.href = "profile.html";
    } else {
      location.href = "postView.html";
    }
  };
}

function createAccount() {
  let userName = document.querySelector(
    ".register .modal-body .register-username"
  ).value;
  let name = document.querySelector(
    ".register .modal-body .register-name"
  ).value;
  let email = document.querySelector(
    ".register .modal-body .register-email"
  ).value;
  let password = document.querySelector(
    ".register .modal-body .register-password"
  ).value;
  let image = document.querySelector(".register .modal-body .image input")
    .files[0];

  let formData = new FormData();
  formData.append("username", userName);
  formData.append("name", name);
  formData.append("email", email);
  formData.append("password", password);
  if (image) {
    formData.append("image", image);
  }
  loading.classList.toggle("d-none");
  let create = axios.post(
    `https://tarmeezacademy.com/api/v1/register`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  create
    .then((res) => {
      document.querySelector(".register .modal-body .message").innerHTML = `
            <div class="alert alert-primary" role="alert">
               Congratulations! You are actively energized. You can now explore our exploration. Just log in
           </div>
      `;
    })
    .catch((error) => {
      document.querySelector(
        ".register .modal-body .message"
      ).innerHTML = `  <small class="w-100 ps-3 text-danger">${error.response.data.message}</small>`;
    })
    .finally(() => {
      loading.classList.toggle("d-none");
    });
}

function userLogin() {
  const usernameValue = document.querySelector(".login-username").value;
  const passwordValue = document.querySelector(".login-password").value;
  loading.classList.toggle("d-none");
  let login = axios.post(
    `https://tarmeezacademy.com/api/v1/login`,
    {
      username: usernameValue,
      password: passwordValue,
    },
    {
      headers: {
        Accept: "application/json",
      },
    }
  );
  login
    .then((res) => {
      userLoggedin(res.data.user, res.data.token);
      location.reload();
    })
    .catch((error) => {
      document.querySelector(
        ".login small"
      ).innerHTML = `${error.response.data.message}`;
      document.querySelector(".login-password").value = "";
    })
    .finally(() => {
      loading.classList.toggle("d-none");
    });
}

function userLoggedin(user, token) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
  document
    .querySelector("nav .user-status .logged-in")
    .classList.remove("d-none");
  document
    .querySelector("nav .user-status .logged-out")
    .classList.add("d-none");
  document.querySelector(
    "nav .user-status .logged-in span"
  ).innerHTML = `${user.username}`;
  document.querySelectorAll(".login input")[0].value = "";
  document.querySelectorAll(".login input")[1].value = "";
  document.querySelector(".login .modal-footer .close").click();
  document.querySelector(".post-btn").classList.remove("d-none");
  document.querySelector(
    ".navbar .user-status .logged-in img"
  ).src = `${user.profile_image}`;
}

function userLoggedout() {
  document.querySelector("nav .user-status .logged-in").classList.add("d-none");
  document
    .querySelector("nav .user-status .logged-out")
    .classList.remove("d-none");
  localStorage.clear();
  document.querySelector(".post-btn").classList.add("d-none");
  location.href = "home.html";
}

function createNewPost() {
  let title = document.querySelector(
    "#create-post .modal-body .title input"
  ).value;
  let body = document.querySelector(
    "#create-post .modal-body .body textarea"
  ).value;
  let image = document.querySelector("#create-post .modal-body .image input")
    .files[0];
  let formData = new FormData();
  formData.append("body", body);
  formData.append("title", title);
  if (image) {
    formData.append("image", image);
  }
  loading.classList.toggle("d-none");
  let post = axios.post("https://tarmeezacademy.com/api/v1/posts", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  post
    .then((res) => {
      document.querySelector("#create-post .modal-footer button").click();
      location.reload();
    })
    .catch((error) => {
      document.querySelector(
        "#create-post small"
      ).innerHTML = `${error.response.data.message}`;
    })
    .finally(() => {
      loading.classList.toggle("d-none");
    });
}

function editPost(div, post, id) {
  let editBtn = post.querySelector(`.${div} .container .edit-btn`);
  putDataPost(editBtn, id);
}

function putDataPost(element, id) {
  let titlePost =
    element.nextElementSibling.querySelector(".card-body h5").textContent;
  let bodyPost =
    element.nextElementSibling.querySelector(".card-body p").textContent;

  let newTitle = document.querySelector(
    "#edit-post .modal-body .form .title input"
  );
  let newBody = document.querySelector(
    "#edit-post .modal-body .form .body textarea"
  );
  newTitle.value = titlePost;
  newBody.value = bodyPost;

  document.querySelector("#edit-post .modal-footer .edit-btn").onclick =
    function () {
      let newImage = document.querySelector(
        "#edit-post .modal-body .form .image input"
      ).files[0];
      let formData = new FormData();
      formData.append("body", newBody.value);
      formData.append("title", newTitle.value);
      if (newImage) {
        formData.append("image", newImage);
      }
      formData.append("_method", "put");
      loading.classList.toggle("d-none");
      let post = axios.post(
        `https://tarmeezacademy.com/api/v1/posts/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      post
        .then((res) => {
          document.querySelector("#edit-post .modal-footer button").click();
          location.reload();
        })
        .catch((error) => {
          document.querySelector(
            "#edit-post small"
          ).innerHTML = `${error.response.data.error_message}`;
        })
        .finally(() => {
          loading.classList.toggle("d-none");
        });
    };
}
//////////

function deletePost(id) {
  loading.classList.toggle("d-none");
  let post = axios.delete(`https://tarmeezacademy.com/api/v1/posts/${id}`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  post
    .then((res) => {
      localStorage.removeItem("dataPost");
      // location.href = "home.html";
      if (location.href === "postView.html") {
        location.href = "home.html";
      }
      location.reload();
    })
    .finally(() => {
      loading.classList.toggle("d-none");
    });
}

function setEvents() {
  if (localStorage.getItem("token")) {
    const data = localStorage.getItem("user");
    userLoggedin(JSON.parse(data), localStorage.getItem("token"));
    document.querySelector(".navbar .profile").classList.remove("d-none");
  }
  document.querySelector(".navbar .container span").onclick = () => {
    window.scrollTo({
      top: 0,
      smooth: "behavior",
    });
  };
  document.querySelector(".login .modal-footer .login-btn").onclick = userLogin;
  document.querySelector("nav .user-status .logged-in button").onclick =
    userLoggedout;
  document.querySelector(".register .modal-footer .create-btn").onclick =
    createAccount;
  document.querySelector("#create-post .modal-footer .create-btn").onclick =
    createNewPost;
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".navbar .profile").onclick = () => {
      let userId = JSON.parse(localStorage.getItem("user")).id;
      localStorage.setItem("currentUserProfile", userId);
    };
  });
  document.querySelector(".navbar .profile").onclick = () => {
    console.log("yes");
    let userId = JSON.parse(localStorage.getItem("user")).id;
    localStorage.setItem("currentUserProfile", userId);
  };
}

export {
  showPosts,
  cardClicked,
  createAccount,
  userLogin,
  userLoggedin,
  userLoggedout,
  createNewPost,
  editPost,
  putDataPost,
  deletePost,
  setEvents,
};
