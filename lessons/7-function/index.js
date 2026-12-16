const itemClicked = document.querySelectorAll(".item");
itemClicked.forEach((item) => {
    item.addEventListener("click", (value) => {
        console.log(this);
        
    });
});