import {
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
} from "./global.js";

setEvents();

let loading = document.querySelector(".loading");
let lastPage;

let page = 1;
//page

document.addEventListener("DOMContentLoaded", () => {
  let ticking = false;
  getPosts(page);

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 10
        ) {
          page += 1;
          if (page <= lastPage) {
            getPosts(page);
          }
        }
        ticking = false;
      });
      ticking = true;
    }
  });
});

function getPosts(page) {
  loading.classList.toggle("d-none");
  let posts = axios.get(`https://tarmeezacademy.com/api/v1/posts?page=${page}`);
  posts
    .then((result) => {
      lastPage = result.data.meta.last_page;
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
          "home"
        );
      }
    })
    .finally(() => {
      loading.classList.toggle("d-none");
    });
}
