const BASE_URL = "http://localhost:8080/books";
// add book
function addBook(){
    const title=document.getElementById("title").value;
    const author=document.getElementById("author").value;
    fetch(BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: title,
            author: author
        })
    }).then(res=> res.json())
        .then(()=>{
            alter("Book added sucessfully!");
            getBooks();
        });
}
// all books
function getBooks(){
    fetch(BASE_URL).then(res=> res.join()).then(data=>{
        const list=document.getElementById("bookList");
        list.innerHTML="";
        data.forEach(book=>{
            const li=document.createElement("li");
            li.textContent='${book.title}-${book.author}';
            list.appendChild(li);
        });
    });
}