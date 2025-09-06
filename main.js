isEmpty ();
getCount();
// localStorage.clear();
function nextPreventScrol () {
    let imgContainer = document.getElementsByClassName("imges-container")[0];
    let nextButton = document.getElementsByClassName("next-picture")[0];
    imgContainer.addEventListener("scroll", function () {
        nextButton.style.transform = `translateX(${imgContainer.scrollLeft}px)`;
    });
}
nextPreventScrol ();
function previousPreventScrol () {
    let imgContainer = document.getElementsByClassName("imges-container")[0];
    let previousButton = document.getElementsByClassName("previous-picture")[0];
    imgContainer.addEventListener("scroll", function () {
        previousButton.style.transform = `translateX(${imgContainer.scrollLeft}px)`;
    });
}
previousPreventScrol ();
function showSideBar () {
    let menueButton = document.getElementsByClassName("menue-button")[0];
    let SideBar = document.getElementsByClassName("side-bar")[0];
    menueButton.addEventListener("click", function () {
        SideBar.style.display = "block";
        document.body.style.overflow = "hidden";
        setTimeout(() => {
            showShadowWithSideBar ();
        }, 325);
    });
}
showSideBar ();
function showShadowWithSideBar () {
    let shadow = document.getElementsByClassName("blac-with-side-bar")[0];
    shadow.style.display = "block";
}
function hidShadowWithSideBar () {
    let shadow = document.getElementsByClassName("blac-with-side-bar")[0];
    shadow.style.display = "none";
}

function closeSideBar () {
    let closeButton = document.getElementsByClassName("cloe-button")[0];
    let SideBar = document.getElementsByClassName("side-bar")[0];
    closeButton.addEventListener("click", function () {
        SideBar.style.display = "none";
        document.body.style.overflow = "auto";
        hidShadowWithSideBar ();
    });
}
closeSideBar ();
function scrollToNextPicture () {
    let nextButton = document.getElementsByClassName("next-picture")[0];
    let picture = document.getElementsByClassName("product-picture")[0];
    let picturesContainer = document.getElementsByClassName("imges-container")[0];
    nextButton.addEventListener("click", function () {
        picturesContainer.scrollBy({
            left:  picture.offsetWidth,
            behavior: "smooth"
        });
    });
}
scrollToNextPicture ();
function scrollToPreviousPicture () {
    let previousBUtton = document.getElementsByClassName("previous-picture")[0];
    let picture = document.getElementsByClassName("product-picture")[0];
    let picturesContainer = document.getElementsByClassName("imges-container")[0];
    previousBUtton.addEventListener("click", function () {
        picturesContainer.scrollBy({
            left:  -picture.offsetWidth,
            behavior: "smooth"
        });
    });
}
scrollToPreviousPicture ();
function showCartPage () {
    let cartIcon = document.getElementsByClassName("cart-icon")[0];
    let cartPage = document.getElementsByClassName("cart-page")[0];
    cartIcon.addEventListener("click", function () {
        cartPage.style.display = "block";
    });
}
showCartPage ();
function closecartpage () {
    let cartIcon = document.getElementsByClassName("cart-icon")[0];
    let cartPage = document.getElementsByClassName("cart-page")[0];
    let minos = document.getElementsByClassName("minos")[0];
    let plus = document.getElementsByClassName("plus")[0];
    document.addEventListener("click", function (event) {
        if (!cartPage.contains(event.target) && event.target !== cartIcon && event.target !== minos && event.target !== plus) {
            cartPage.style.display = "none";
        }
    });
}
closecartpage ();
function deleteProductFromCart () {
    let deleteButton = document.getElementsByClassName("delete-button")[0];
    let theProduct = document.getElementsByClassName("product-in-cart")[0];
    let emptyText = document.getElementsByClassName("empty-text")[0];
    deleteButton.addEventListener("click", function () {
        theProduct.style.display = "none";
        emptyText.style.display = "block";
        window.localStorage.setItem("empty", "yes");
    });
}
deleteProductFromCart ();
function isEmpty () {
    let theProduct = document.getElementsByClassName("product-in-cart")[0];
    let emptyText = document.getElementsByClassName("empty-text")[0];
    if (localStorage.getItem("empty")) {
        theProduct.style.display = "none";
        emptyText.style.display = "block";
    }
}
function addToCart () {
    let addToCart = document.getElementsByClassName("add-to-cart-button")[0];
    let theProduct = document.getElementsByClassName("product-in-cart")[0];
    let emptyText = document.getElementsByClassName("empty-text")[0];
    addToCart.addEventListener("click", function () {
        window.localStorage.removeItem("empty");
        theProduct.style.display = "flex";
        emptyText.style.display = "none";
    });
}
addToCart ();
function counter () {
    let plus = document.getElementsByClassName("plus")[0];
    let minos = document.getElementsByClassName("minos")[0];
    let number = document.getElementsByClassName("count")[0];
    let numberCart = document.getElementsByClassName("number-cart")[0];
    let resultCart = document.getElementsByClassName("result")[0];
    let count = parseInt(number.textContent);
    plus.addEventListener("click", function () {
        count++;
        number.textContent = count;
        numberCart.textContent = count;
        resultCart.textContent = `$${count * 125.00}`;
        window.localStorage.setItem("count", count);
    });
    minos.addEventListener("click", function () {
        count--;
        number.textContent = count;
        numberCart.textContent = count;
        resultCart.textContent = `$${count * 125.00}`;
        window.localStorage.setItem("count", count);
    });
}
counter ();
function getCount () {
    let number = document.getElementsByClassName("count")[0];
    let numberCart = document.getElementsByClassName("number-cart")[0];
    let resultCart = document.getElementsByClassName("result")[0];
    if (localStorage.getItem("count")) {
        number.textContent = localStorage.getItem("count");
        numberCart.textContent = localStorage.getItem("count");
        resultCart.textContent = `$${localStorage.getItem("count") * 125.00}`;
    }
}
function picturesManagment () {
    let pictures = document.querySelectorAll(".product-picture");
    let mainPicture = document.getElementsByClassName("main-img-desctop")[0];
    pictures.forEach( function (element) {
        element.addEventListener("click", function () {
            let img = document.createElement("img");
            img.src = element.src;
            mainPicture.innerHTML = img.outerHTML;
            mainPicture.children[0].style.width = "100%";
            mainPicture.children[0].style.height = "auto";
            mainPicture.children[0].style.borderRadius = "15px";
            mainPicture.children[0].style.maxWidth = "800px";
        });
    });
}
picturesManagment ();