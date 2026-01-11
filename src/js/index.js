import templatePosts from '../templates/posts.hbs';

const containerPosts = document.getElementById('postsContainer');

const fetchPostsBtn = document.querySelector('.btn');

fetchPostsBtn.addEventListener('click', async () => {
    try {
        const posts = await fetchPosts();
        renderPosts(posts);
    } catch (error) {
        console.log(error)
    }
});

async function fetchPosts() {
    const response = await axios.get(
        "https://jsonplaceholder.typicode.com/posts?_limit=5"
    );
    return response.data;
};

function renderPosts(posts) {
    const markup = posts
        .map(({ id, title, body, userId }) => {
            return `<div id="postsContainer">${title}</div>`;
        })
        .join('');
    containerPosts.innerHTML = markup;
}

const base = "http://localhost:3000/posts";

// Отримання списку постів

async function getPosts() {
    try {
        const response = await fetch(base);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
    }
}

// Створення нового поста

async function createPost(event) {
    event.preventDefault();
    const title = event.target.titleInput.value;
    const content = event.target.contentInput.value;
    if (!title || !content) return;
    try {
        await fetch(base, {});
    } catch (error) {
        console.error(error);
    }
}

// Оновлення поста

async function updatePost(id, title, content) {
    try {
    } catch (error) {
        console.error(error);
    }
}

// Видалення поста

async function deletePost(event) {
    // console.log("event.target", event.target);
    const button = event.target.closest('[data-action="delete"]');
    const id = button?.dataset.id;
    const confirmDelete = confirm('Ви впевнені, що хочете видалити цей пост?');
    console.log(confirmDelete); 
    if (!confirmDelete) return;
    try {
        await fetch(`${base}/${id}`, {method: 'DELETE'});
        const posts = await getPosts();
        renderPosts(posts);
    } catch (error) {
        console.error(error);
    }
}

// Додавання коментаря до поста

async function createComment(postId, comment) {
    try {
    } catch (error) {
        console.error(error);
    }
}

// Оновлення відображення постів на сторінці

function renderPosts(posts) {
    const markup = templatePosts(posts);
    containerPosts.innerHTML = markup;
}

// Обробник події для створення поста

document.getElementById('createPostForm').addEventListener('submit', createPost);

// // Обробник події для редагування поста

// document.addEventListener('click', cb);

// // Обробник події для видалення поста

document.addEventListener('click', deletePost);

// Обробник події для додавання коментаря

// document.addEventListener('submit', cb);

// Запуск додатку

async function startApp() {
    const posts = await getPosts();
    renderPosts(posts);
}

startApp();