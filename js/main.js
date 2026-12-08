// 1. createElemWithText
const createElemWithText = (elemType = "p", text = "", className) => {
  const element = document.createElement(elemType);
  element.textContent = text;
  if (className) {
    element.classList.add(className);
  }
  return element;
};

// 2. createSelectOptions
const createSelectOptions = (users) => {
  if (!users) return undefined;
  const options = [];
  for (const user of users) {
    const option = document.createElement("option");
    option.value = user.id;
    option.textContent = user.name;
    options.push(option);
  }
  return options;
};

// 3. toggleCommentSection
const toggleCommentSection = (postId) => {
  if (!postId) return undefined;
  const section = document.querySelector(`section[data-post-id="${postId}"]`);
  if (!section) return null;
  section.classList.toggle("hide");
  return section;
};

// 4. toggleCommentButton
const toggleCommentButton = (postId) => {
  if (!postId) return undefined;
  const button = document.querySelector(`button[data-post-id="${postId}"]`);
  if (!button) return null;
  button.textContent =
    button.textContent === "Show Comments" ? "Hide Comments" : "Show Comments";
  return button;
};

// 5. deleteChildElements
const deleteChildElements = (parentElement) => {
  if (!parentElement || !(parentElement instanceof Element)) return undefined;
  let child = parentElement.lastElementChild;
  while (child) {
    parentElement.removeChild(child);
    child = parentElement.lastElementChild;
  }
  return parentElement;
};

// 6. addButtonListeners
// 6. addButtonListeners
const addButtonListeners = () => {
  const buttons = document.querySelectorAll("main button");
  if (!buttons || buttons.length === 0) return buttons;
  buttons.forEach((button) => {
    const postId = button.dataset.postId;
    if (postId) {
      button.addEventListener("click", (event) => {
        toggleComments(event, postId);
      });
    }
  });
  return buttons;
};

// 7. removeButtonListeners
const removeButtonListeners = () => {
  const buttons = document.querySelectorAll("main button");
  if (!buttons || buttons.length === 0) return buttons;
  buttons.forEach((button) => {
    const postId = button.dataset.id;
    if (postId) {
      button.removeEventListener("click", (event) => {
        toggleComments(event, postId);
      });
    }
  });
  return buttons;
};

// 8. createComments
const createComments = (comments) => {
  if (!comments) return undefined;
  const fragment = document.createDocumentFragment();
  for (const comment of comments) {
    const article = document.createElement("article");
    const h3 = createElemWithText("h3", comment.name);
    const body = createElemWithText("p", comment.body);
    const email = createElemWithText("p", `From: ${comment.email}`);
    article.append(h3, body, email);
    fragment.append(article);
  }
  return fragment;
};

// 9. populateSelectMenu
const populateSelectMenu = (users) => {
  if (!users) return undefined;
  const selectMenu = document.getElementById("selectMenu");
  if (!selectMenu) return undefined;
  const options = createSelectOptions(users);
  for (const option of options) {
    selectMenu.append(option);
  }
  return selectMenu;
};

// 10. getUsers
const getUsers = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching users:", error);
  }
};

// 11. getUserPosts
const getUserPosts = async (userId) => {
  if (!userId) return undefined;
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching user posts:", error);
  }
};

// 12. getUser
const getUser = async (userId) => {
  if (!userId) return undefined;
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${userId}`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching user:", error);
  }
};

// 13. getPostComments
const getPostComments = async (postId) => {
  if (!postId) return undefined;
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/comments?postId=${postId}`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching post comments:", error);
  }
};

// 14. displayComments
const displayComments = async (postId) => {
  if (!postId) return undefined;
  const section = document.createElement("section");
  section.dataset.postId = postId;
  section.classList.add("comments", "hide");
  const comments = await getPostComments(postId);
  const fragment = createComments(comments);
  section.append(fragment);
  return section;
};

// 15. createPosts
const createPosts = async (posts) => {
  if (!posts) return undefined;
  const fragment = document.createDocumentFragment();
  for (const post of posts) {
    const article = document.createElement("article");
    const h2 = createElemWithText("h2", post.title);
    const body = createElemWithText("p", post.body);
    const postIdPara = createElemWithText("p", `Post ID: ${post.id}`);
    const author = await getUser(post.userId);
    const authorPara = createElemWithText(
      "p",
      `Author: ${author.name} with ${author.company.name}`
    );
    const catchPhrasePara = createElemWithText("p", author.company.catchPhrase);
    const button = createElemWithText("button", "Show Comments");
    button.dataset.postId = post.id;
    const section = await displayComments(post.id);
    article.append(h2, body, postIdPara, authorPara, catchPhrasePara, button, section);
    fragment.append(article);
  }
  return fragment;
};

// 16. displayPosts
const displayPosts = async (posts) => {
  const main = document.querySelector("main");
  if (!main) return undefined;
  const element = posts
    ? await createPosts(posts)
    : createElemWithText(
        "p",
        "Select an Employee to display their posts.",
        "default-text"
      );
  main.append(element);
  return element;
};

// 17. toggleComments
const toggleComments = (event, postId) => {
  if (!event || !postId) return undefined;
  event.target.listener = true;
  const section = toggleCommentSection(postId);
  const button = toggleCommentButton(postId);
  return [section, button];
};

// 18. refreshPosts
const refreshPosts = async (posts) => {
  if (posts == null) return undefined;
  const removeButtons = removeButtonListeners();
  const main = deleteChildElements(document.querySelector("main"));
  const fragment = await displayPosts(posts);
  const addButtons = addButtonListeners();
  return [removeButtons, main, fragment, addButtons];
};

// 19. selectMenuChangeEventHandler
const selectMenuChangeEventHandler = async (event) => {
  if (!event) return undefined;
  const selectMenu = document.getElementById("selectMenu");
  if (selectMenu) {
    selectMenu.disabled = true;
  }
  const selectedUserId = event?.target?.value;
  const userId = /^\d+$/.test(String(selectedUserId ?? ""))
    ? selectedUserId
    : 1;
  try {
    const posts = await getUserPosts(userId);
    const refreshPostsArray = await refreshPosts(posts);
    return [userId, posts, refreshPostsArray];
  } finally {
    if (selectMenu) {
      selectMenu.disabled = false;
    }
  }
};

// 20. initPage
const initPage = async () => {
  const users = await getUsers();
  const select = populateSelectMenu(users);
  return [users, select];
};

// 21. initApp
const initApp = () => {
  initPage();
  const selectMenu = document.getElementById("selectMenu");
  if (selectMenu) {
    selectMenu.addEventListener("change", selectMenuChangeEventHandler);
  }
};

document.addEventListener("DOMContentLoaded", initApp);