import {
  userLogin,
  userLoggedin,
  userLoggedout,
  createAccount,
  createNewPost,
  editPost,
  putDataPost,
  deletePost,
  showPosts,
  setEvents,
} from "./global.js";

setEvents();
let userId = localStorage.getItem("currentUserProfile");
let loading = document.querySelector(".loading");

getUserDetails(userId);

function getUserDetails(userId) {
  loading.classList.toggle("d-none");
  let userPosts = axios.get(
    `https://tarmeezacademy.com/api/v1/users/${userId}`
  );
  userPosts
    .then((result) => {
      let data = result.data.data;
      fillUserDetails(data);
      getUserPosts(userId);
    })
    .catch((error) => {
      document.querySelector(
        ".user-details small"
      ).innerHTML = `${error.response.data.message}`;
    })
    .finally(() => {
      loading.classList.toggle("d-none");
    });
}

function fillUserDetails(data) {
  let profile_image = data.profile_image;
  if (Object.keys(data.profile_image).length === 0) {
    profile_image =
      "data:image/png;base64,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";
  }
  let container = document.querySelector(".user-details .container");
  container.innerHTML = `
    <div class="inf p-5 shadow d-flex align-items-center flex-column flex-md-row ">
         <div class="left d-flex align-items-center flex-column flex-md-row w-100 w-lg-50">
                        <div class="image me-0 me-md-4 rounded-pill overflow-hidden p-1 bg-black"><img class="rounded-pill" src="${profile_image}" alt="" style="width:110px; height: 110px;"></div>
                        <div class="name text-center">
                            <span class="d-block fs-4">${data.username}</span>
                            <span class="d-block fs-4">${data.name}</span>
                        </div>
                     </div>
                     <div class="right text-center mt-3 mt-lg-0 w-100 w-lg-50">
                          <span class="posts-count fs-4 d-block">${data.posts_count} posts</span>
                          <span class="comments-count fs-4 d-block">${data.comments_count} comments</span>
         </div>
    </div>
    <h2 class="mt-5 mb-5">${data.username} posts</h2>
    `;
}

function getUserPosts(userId) {
  loading.classList.toggle("d-none");
  let post = axios.get(
    `https://tarmeezacademy.com/api/v1/users/${userId}/posts`
  );
  post
    .then((result) => {
      for (let user of result.data.data) {
        let { title, body, author, image, created_at, comments_count, id } =
          user;
        showPosts(
          image,
          title,
          body,
          created_at,
          comments_count,
          id,
          author,
          "profile"
        );
      }
    })
    .finally(() => {
      loading.classList.toggle("d-none");
    });
}

setEvents();
