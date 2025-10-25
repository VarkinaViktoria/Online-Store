// ₽
const ArrCarts = [
    {
        name: "Barmariska, платье",
        price: "1 992",
        img: "./imgCarts/dress1.png",
        imgBack:"./imgCarts/dress1Back.png",
        descriptionBrend: "Апрель - один из крупнейших российских производителей одежды из трикотажа и современный бренд с 30-летней историей. На собственной фабрике, оснащённой современным оборудованием, Апрель использует только высококачественные полотна премиум-класса", 
        composition:"Хлопок - 92%, Лайкра - 8%",
        length: "114",
        seacon:"Лето",
        color:"Синий",
        country:"Россия",
        category: "clothing"
    },
    {
        name: "Chale, шарф",
        price: "1 883",
        img: "./imgCarts/scarf1.png",
        imgBack:"./imgCarts/scarf1Back.png",
        descriptionBrend: "Данный товар является частью проекта Lamoda planet - специального раздела нашего каталога, где мы собрали экологичные, этичные, инклюзивные и благотворительные товары.", 
        composition:"Вискоза - 70%, Шерсть - 30%",
        length: "190",
        seacon:"Демисезон, зима",
        color:"Голубой",
        country:"Россия",
        category: "accessories"
    },
    {
        name: "Freddy, футболка",
        price: "2 400",
        img: "./imgCarts/tShot1.png",
        imgBack:"./imgCarts/tShot1Back.png",
        descriptionBrend: "Футболка выполнена из мягкого и приятного на ощупь хлопкового трикотажа. Детали: свободный крой, короткий рукав.", 
        composition:"Хлопок - 100%",
        length: "57",
        seacon:"Мульти",
        color:"Синий",
        country:"Индонезия",
        category: "clothing"
    },
    {
        name: "Апрель, платье",
        price: "1 424",
        img: "./imgCarts/dress2.png",
        imgBack:"./imgCarts/dress2Back.png",
        descriptionBrend: "ZARINA - первый российский фэшн-бренд с 30-летней историей. Бренд вдохновлен сильными и талантливыми женщинами, которые создали первую в России модную марку одежды. Сегодня ZARINA - это стильный капсульный гардероб на каждый день по доступным ценам для миллионов женщин и мужчин.", 
        composition:"Вискоза - 75%, Полиэстер - 25%",
        length: "120",
        seacon:"Мульти",
        color:"Бежевый",
        country:"Китай",
        category: "clothing"
    },
    {
        name: "Fila, кроссовки",
        price: "4 999",
        img: "./imgCarts/sneakers1Back.png",
        imgBack:"./imgCarts/sneakers1.png",
        descriptionBrend: "Футболка выполнена из мягкого и приятного на ощупь хлопкового трикотажа. Детали: свободный крой, короткий рукав.", 
        composition:"Искусственная кожа",
        length: "36",
        seacon:"Мульти",
        color:"Черный",
        country:"Китай",
        category: "footwear"
    },
    {
        name: "Mango, сумка",
        price: "6 999",
        img: "./imgCarts/bag1.png",
        imgBack:"./imgCarts/bag1Back.png",
        descriptionBrend: "Международный бренд Mango создает продукцию в уникальном стиле, который отражается в легкости комбинации выпускаемых коллекций одежды, обуви и аксессуаров. Философия бренда основана на постоянном инновационном развитии и создании ассортимента высокого качества.", 
        composition:"Полиуретан",
        length: "25",
        seacon:"Мульти",
        color:"Коричневый",
        country:"Китай",
        category: "accessories"
    },
    {
        name: "Dynki, платье",
        price: "11 920",
        img: "./imgCarts/dress3.png",
        imgBack:"./imgCarts/dress3Back.png",
        descriptionBrend: "Данный товар является частью проекта Lamoda planet - специального раздела нашего каталога, где мы собрали экологичные, этичные, инклюзивные и благотворительные товары.", 
        composition:"95% Полиэстер, 5% Эластан",
        length:" 165",
        seacon:"Мульти",
        color:"Красный",
        country:"Россия",
        category: "clothing"
    },
    {
        name: "Calzedonia, брюки",
        price: "3 999",
        img: "./imgCarts/pants1.png",
        imgBack:"./imgCarts/pants1Back.png",
        descriptionBrend: "Calzedonia - итальянский модный бренд чулочно-носочных изделий, пляжной одежды и купальников для женщин, мужчин и детей. Бренд был основан в 1987 году в пригороде Вероны, Италия и сразу завоевал любовь многочисленных покупателей по всему миру, в том числе и в России. ", 
        composition:"Вискоза - 65%, Полиамид - 30%, Эластан - 5%",
        length: "115",
        seacon:"Мульти",
        color:"Черный",
        country:"Сербия",
        category: "clothing"
    },
    {
        name: "Ruxara, очки",
        price: "1 050",
        img: "./imgCarts/Glasses1.png",
        imgBack:"./imgCarts/Glasses1Back.png",
        descriptionBrend: "Данный товар является частью проекта Lamoda planet - специального раздела нашего каталога, где мы собрали экологичные, этичные, инклюзивные и благотворительные товары. Товар произведен в стране присутствия Lamoda, что позволяет поддерживать развитие локальных фабрик, мастеров и швей. ", 
        composition:"Металл - 100%",
        length: "6",
        seacon:"Мульти",
        color:"Коричневый",
        country:"Китай",
        category: "accessories"
    },
    {
        name: "Fila, кроссовки",
        price: "4 014",
        img: "./imgCarts/sneakers3Back.png",
        imgBack:"./imgCarts/sneakers3.png",
        descriptionBrend: "Кроссовки выполнены из искусственной кожи и текстиля. Детали: вставка для стабилизации стопы, амортизирующая подошва из ЭВА, резиновая подметка.", 
        composition:"Натуральная кожа",
        length: "38",
        seacon:"Мульти",
        color:"Коричневый",
        country:"Китай",
        category: "footwear"
    },
    {
        name: "HappyFox, футболка",
        price: "680",
        img: "./imgCarts/tShot2.png",
        imgBack:"./imgCarts/tShot2Back.png",
        descriptionBrend: "Футболка выполнена из мягкого и приятного на ощупь хлопкового трикотажа. Детали: свободный крой, короткий рукав.", 
        composition:"Хлопок - 100%",
        length: "70",
        seacon:"Мульти",
        color:"Бордовый",
        country:"Узбекистан",
        category: "clothing"
    },
    {
        name: "Barmariska, платье",
        price: "1 992",
        img: "./imgCarts/dress5.png",
        imgBack:"./imgCarts/dress5Back.png",
        descriptionBrend: "Данный товар является частью проекта Lamoda planet - специального раздела нашего каталога, где мы собрали экологичные, этичные, инклюзивные и благотворительные товары.", 
        composition:"состав",
        length:"длина",
        seacon:"сезон",
        color:"цвет",
        country:"страна",
        category: "clothing"
    },
    {
        name: "Terranova, ремень",
        price: "399",
        img: "./imgCarts/belt1.png",
        imgBack:"./imgCarts/belt1Back.png",
        descriptionBrend: "Данный товар является частью проекта Lamoda planet - специального раздела нашего каталога, где мы собрали экологичные, этичные, инклюзивные и благотворительные товары. Товар произведен в стране присутствия Lamoda, что позволяет поддерживать развитие локальных фабрик, мастеров и швей. ", 
        composition:"Искусственная кожа - 100%",
        length: "60-90",
        seacon:"Мульти",
        color:"Черный",
        country:"Японские",
        category: "accessories"
    },
    {
        name: "O'stin, брюки",
        price: "1 599",
        img: "./imgCarts/pants2.png",
        imgBack:"./imgCarts/pants2Back.png",
        descriptionBrend: "O'stin создает коллекции для мужчин, женщин и детей, предлагая модные решения на каждый день с безупречным качеством исполнения. Бренду удалость внедрить в повседневные коллекции элегантность и непревзойденный комфорт, благодаря высокому качеству материалов и современным технологиям производства. ", 
        composition:"Хлопок - 100%",
        length: "95",
        seacon:"Мульти",
        color:"Хаки",
        country:"Бангладеш",
        category: "clothing"
    },
    {
        name: "Zarina, рубашка",
        price: "1 899",
        img: "./imgCarts/shirt1.png",
        imgBack:"./imgCarts/shirt1Back.png",
        descriptionBrend: "Футболка выполнена из мягкого и приятного на ощупь хлопкового трикотажа. Детали: свободный крой, короткий рукав.", 
        composition:"Хлопок - 100%",
        length: "65",
        seacon:"Мульти",
        color:"Голубая",
        country:"Китай",
        category: "clothing"
    },
    {
        name: "Brigs, кроссовки",
        price: "2 999",
        img: "./imgCarts/sneakers2Back.png",
        imgBack:"./imgCarts/sneakers2.png",
        descriptionBrend: "Кроссовки выполнены из искусственной кожи и текстиля. Детали: вставка для стабилизации стопы, амортизирующая подошва из ЭВА, резиновая подметка.", 
        composition:"Натуральная кожа",
        length: "37",
        seacon:"Лето",
        color:"Бежевый",
        country:"Китай",
        category: "footwear"
    }, 
];

// Добавление обработчиков событий для категорий
const categories = document.querySelectorAll(".colorCatalogs");
categories.forEach(category => {
    category.addEventListener("click", function () {
        const selectedCategory = this.id; 
        cartCreate(ArrCarts, selectedCategory); 
    });
});

// Создание правого блока с логотипом и поиском
function basket() {
    const buttonSearch = document.getElementById("buttonSearch")
    const basket = document.getElementById("basket")

    buttonSearch.addEventListener("click", function () {
        const valueInput = input.value;
        input.value = "";
        cartCreate(ArrCarts, valueInput);
    });
    basket.addEventListener("click", showCart);
    // return
}
basket()

// Создание контейнера для продуктов
const products = document.createElement("div");
products.className = "products";

let cartItems = [];

const inputSearch = document.querySelector(".inputSearch"); // Получаем элемент поиска

inputSearch.addEventListener("input", () => {
    const searchTerm = inputSearch.value.toLowerCase(); 
    cartCreate(ArrCarts, searchTerm); 
});

//функция cartCreate
function cartCreate(arr, valueInput) {
    const products = document.getElementById("products"); 
    products.innerHTML = "";

    const filteredProducts = arr.filter(product => {
        if (valueInput === "все" || valueInput === "back") {
            return true;
        }
        return product.category === valueInput || product.name.toLowerCase().includes(valueInput);
    });

    if (filteredProducts.length === 0) {
        products.textContent = "Нет доступных товаров по вашему запросу.";
        return;
    }

    filteredProducts.forEach(product => {
        let divContainerCart = document.createElement("div");
        divContainerCart.className = "divContainerCart";

        let h3 = document.createElement("h3");
        let img = document.createElement("img");
        img.classList.add("imgCarts");
        let p = document.createElement("p");
        let pay = document.createElement("button");
        pay.classList.add("buttonBaner", "sizeBanerBtn");
        pay.textContent = "В корзину";

        h3.textContent = product.name;
        img.src = product.img; 
        p.textContent = product.price + "₽";

        divContainerCart.appendChild(img);
        divContainerCart.appendChild(h3);
        divContainerCart.appendChild(p);
        divContainerCart.appendChild(pay);
        products.appendChild(divContainerCart);

        pay.addEventListener("click", () => {
            cartItems.push(product);
            alert(`${product.name} добавлен в корзину!`);
        });
        img.addEventListener("click", () => {
            popatCreate(product);
        });
    });
}

// Функция для создания всплывающего окна с информацией о товаре
function popatCreate(item) {
    const divPopatBack = document.createElement("div");
    divPopatBack.classList.add("divPopatBack");

    const divPopatСommon = document.createElement("div");
    divPopatСommon.classList.add("divPopatСommon");

    const divPopatCart = document.createElement("div");
    divPopatCart.classList.add("divPopatCart");

    const divPopatInfo = document.createElement("div");
    divPopatInfo.classList.add("divPopatInfo");

    const buttonClose = document.createElement("button");
    buttonClose.classList.add("buttonClose");
    buttonClose.textContent = "x";
    buttonClose.addEventListener("click", function () {
        divPopatBack.remove();
    });

    const img = document.createElement("img");
    img.classList.add("imgCartPopat");
    const imgBack = document.createElement("img");
    imgBack.classList.add("imgCartPopat");

    img.src = item.img;
    imgBack.src = item.imgBack;

    divPopatCart.appendChild(img);
    divPopatCart.appendChild(imgBack);

    const divName = document.createElement("div");
    divName.classList.add("divName");

    const divStructure = document.createElement("div");
    divStructure.classList.add("divStructure");

    const divDescription = document.createElement("div");
    divDescription.classList.add("divDescription");

    // divName
    const name = document.createElement("h2");
    name.classList.add("nameSize");
    name.textContent = item.name;

    const price = document.createElement("span");
    price.classList.add("priseSize");
    price.textContent = item.price + " ₽";

    divName.appendChild(name);
    divName.appendChild(price);

    // divStructure
    const descriptionBrendP = document.createElement("h3");
    descriptionBrendP.textContent = "О бренде";

    const descriptionBrend = document.createElement("p");
    descriptionBrend.classList.add("descriptionBrendSize");
    descriptionBrend.textContent = item.descriptionBrend;

    divStructure.appendChild(descriptionBrendP);
    divStructure.appendChild(descriptionBrend);

    // divDescription
    const structureDescription = document.createElement("h3");
    structureDescription.classList.add("structureDescriptionSize");
    structureDescription.textContent = "О товаре";

    const composition = document.createElement("span");
    composition.textContent = `Состав, % .......... ${item.composition}`; 

    const length = document.createElement("span");
    length.textContent = `Длина, см .......... ${item.length} см`;

    const seacon = document.createElement("span");
    seacon.textContent = `Сезон ............ ${item.seacon}`;

    const color = document.createElement("span");
    color.textContent = `Цвет ............ ${item.color}`;
    
    const country = document.createElement("span");
    country.textContent = `Страна ............ ${item.country}`;

    divDescription.appendChild(structureDescription);
    divDescription.appendChild(composition);
    divDescription.appendChild(length);
    divDescription.appendChild(seacon);
    divDescription.appendChild(color);
    divDescription.appendChild(country);

    divPopatInfo.appendChild(divName);
    divPopatInfo.appendChild(divStructure);
    divPopatInfo.appendChild(divDescription);

    const pay = document.createElement("button");
    pay.classList.add("buttonBaner", "payButtonPopat");
    pay.textContent = "В корзину";

    pay.addEventListener("click", function () {
        cartItems.push(item);
        alert(`${item.name} добавлен в корзину!`); 
    });

    divDescription.appendChild(pay);
    divPopatBack.appendChild(buttonClose);
    divPopatСommon.appendChild(divPopatCart);
    divPopatСommon.appendChild(divPopatInfo);
    divPopatBack.appendChild(divPopatСommon)
    document.body.appendChild(divPopatBack);
}

// Функция для отображения содержимого корзины в модальном окне
function showCart() {
    const divCartBack = document.createElement("div");
    divCartBack.classList.add("divPopatBack"); 
    const divCart = document.createElement("div");
    divCart.classList.add("divPopatBasket");

    const buttonClose = document.createElement("button");
    buttonClose.classList.add("buttonClose");
    buttonClose.textContent = "x";
    buttonClose.addEventListener("click", function () {
        divCartBack.remove();
    });

    const title = document.createElement("h3");
    title.textContent = "Товары добавленные в корзину";

    const divCartBunnotdesign= document.createElement("div");
    divCartBunnotdesign.classList.add("divCartBunnotdesign")

    const buttonPay = document.createElement("button");
    buttonPay.classList.add("buttonBaner")
    buttonPay.textContent = "Оформить заказ"

    


    divCartBunnotdesign.appendChild(buttonPay);


    // Создаем контейнер для товаров в корзине
    const itemsContainer = document.createElement("div");
    itemsContainer.classList.add("itemsContainer");

    // Отображение товаров в корзине
    cartItems.forEach(item => {
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("itemDiv");

        // imgcontainer
        const imgCartBacket = document.createElement("div");
        const img = document.createElement("img");
        img.src = item.img;
        img.classList.add("imgCartBacket");

        imgCartBacket.appendChild(img);

        // infoContain
        const infoContain = document.createElement("div");
        infoContain.classList.add("infoContain");

        const itemName = document.createElement("p");
        itemName.textContent = item.name;

        const itemColor = document.createElement("p");
        itemColor.textContent = item.color;

        infoContain.appendChild(itemName);
        infoContain.appendChild(itemColor);

        // priceContainer
        const priceContainer = document.createElement("div");
        priceContainer.classList.add("priceContainer");

        const itemPrice = document.createElement("p");
        itemPrice.textContent = item.price + " ₽";

        const plentyProducts = document.createElement("div");
        plentyProducts.classList.add("plentyProducts");

        const buttonPlus = document.createElement("button");
        buttonPlus.classList.add("buttonSizeBascet");
        buttonPlus.textContent = "+";
        

        const buttonMinus = document.createElement("button");
        buttonMinus.classList.add("buttonSizeBascet");
        buttonMinus.textContent = "-";

        const numberProduct = document.createElement("span");
        numberProduct.textContent = item.quantity || 1

        buttonPlus.addEventListener("click", () => { 
            item.quantity = (item.quantity || 1) + 1;
            numberProduct.textContent = item.quantity; 
        })
        buttonMinus.addEventListener("click", () => { 
            if (item.quantity > 1) { 
                item.quantity--;  
                numberProduct.textContent = item.quantity;
            }   
        })

        plentyProducts.appendChild(buttonMinus);
        plentyProducts.appendChild(numberProduct);
        plentyProducts.appendChild(buttonPlus);

        priceContainer.appendChild(itemPrice);
        priceContainer.appendChild(plentyProducts);

        itemDiv.appendChild(imgCartBacket);
        itemDiv.appendChild(infoContain);
        itemDiv.appendChild(priceContainer);
        itemsContainer.appendChild(itemDiv); 
    });

    buttonPay.addEventListener("click", function(){
        itemsContainer.remove()
        buttonPay.classList.add("buttonPay")
        buttonPay.classList.remove("buttonBaner")
    })

    divCart.appendChild(buttonClose)
    divCart.appendChild(title);
    divCart.appendChild(itemsContainer); 
    divCart.appendChild(divCartBunnotdesign)
    divCartBack.appendChild(divCart);
    document.body.appendChild(divCartBack);
}

// Вызов cartCreate для отображения всех товаров
const value = "все";
cartCreate(ArrCarts, value);

function sendingRequest(){
    const sendingRequestButton = document.querySelectorAll(".buttonBaner.sizeBanerBtn")
        sendingRequestButton.forEach(button => { 
            button.addEventListener("click", function() { 
                const input = document.querySelector(".inpunDiscount")
                if (input) { 
                    input.value = " "; 
                }
            })
        })
    }
document.addEventListener("DOMContentLoaded",  sendingRequest())
