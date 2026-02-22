function remove() {
    const div = document.getElementById('container');
    while (div.firstChild) {
        div.removeChild(div.firstChild);
    }
}

function nextPage(id, isDelete) {
    remove()
    const template = document.getElementById(id)
    let tempContent = template.content.cloneNode(true);
    document.getElementById('container').appendChild(tempContent)
    // console.log(getCurrentUser());
    // console.log(`הדף הנוכחי הוא: ${id}`);
    history.pushState({ page: id }, '', `#${id}`);
    // console.log(getCurrentUser());

    if (id === 'listDiv') {
        document.getElementById('sendPost').addEventListener('click', createRequestPost);
        createRequestGet()
    }

    if (isDelete) {
        history.replaceState({ page: id }, '', `#${id}`);
        window.location.reload();
    }


}
window.onpopstate = function (event) {
    const pageId = event.state ? event.state.page : 'logIn'; // ברירת מחדל ל-page1 אם אין מצב
    remove();
    const template = document.getElementById(pageId);
    let tempContent = template.content.cloneNode(true);
    document.getElementById('container').appendChild(tempContent);
}

window.onload = function () {
    const initialPage = location.hash ? location.hash.substring(1) : 'logIn';
    nextPage(initialPage);
    console.log("טעינת הדף" + initialPage);
};

function logOut() {
    setCurrentUser(null);
    nextPage('logIn');
    window.location.reload();
}

//setCurrentUser(null);
// console.log('התרפרשתי' + getCurrentUser());

