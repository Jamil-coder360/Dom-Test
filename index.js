
const service = document.querySelector(".service");
const services = document.querySelector(".serviceitem");
const remove = document.querySelector(".remove");
const add = document.querySelector(".add");
remove.addEventListener("click", () => {
    service.innerHTML = "<h3> Remove Everything !</h3>";
   
});
add.addEventListener("click", () => {
    serviceMood();
});
console.log(services);
const news = [
    {
        image: "./Image/image.jpg",
        title: "News Title 1",
        description: "This is the description for news item 1."
    },
    {
       image: "./Image/image.jpg",
        title: "News Title 2",
        description: "This is the description for news item 2."
    },
    {
       image: "./Image/image.jpg",
        title: "News Title 2",
        description: "This is the description for news item 2."
    },
    {
        image: "./Image/image.jpg",
        title: "News Title 2",
        description: "This is the description for news item 2."
    },
    {
        image: "./Image/image.jpg",
        title: "News Title 2",
        description: "This is the description for news item 2."
    },
    {
        image: "./Image/image.jpg",
        title: "News Title 2",
        description: "This is the description for news item 2."
    },
    {
       image: "./Image/image.jpg",
        title: "News Title 2",
        description: "This is the description for news item 2."
    },
    {
        image: "./Image/image.jpg",
        title: "News Title 2",
        description: "This is the description for news item 2."
    },
    {image: "./Image/image.jpg",
        title: "News Title 2",
        description: "This is the description for news item 2."
    },
    {
        image: "./Image/image.jpg",
        title: "News Title 2",
        description: "This is the description for news item 2."
    },
    {
       image: "./Image/image.jpg",
        title: "News Title 2",
        description: "This is the description for news item 2."
    },
    {
        image: "./Image/image.jpg",
        title: "News Title 2",
        description: "This is the description for news item 2."
    },
    {
        image: "./Image/image.jpg",
        title: "News Title 2",
        description: "This is the description for news item 2."
    },
    {
       image: "./Image/image.jpg",
        title: "News Title 2",
        description: "This is the description for news item 2."
    },
    {
       image: "./Image/image.jpg",
        title: "News Title 3",
        description: "This is the description for news item 3."
    }
];

function serviceMood() {
    service.innerHTML = "";

    for (let index = 0; index < news.length; index++) {
        serviceItem= `
        <div class="card" style="width: 18rem;">
            <img src="${news[index].image}" class="card-img-top" alt="news image">
            <div class="card-body">
                <h5 class="card-title">${news[index].title}</h5>
                <p class="card-text">${news[index].description}</p>
                <a href="#" class="btn btn-primary">Read More</a>
            </div>
        </div>`;
        service.innerHTML += serviceItem;
    }
    console.log(service);

}

serviceMood();
