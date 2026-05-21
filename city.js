const cities=[
    {name:"غزة هاشم", title:"مدينة الصمود", img:"images/gaza.jpeg"},
    {name:" القدس الشريف", title:"مدينة الصمود..تاريخ يرويه الحجر", img:'images/jerosalem.jpeg'},
    {name:" يافا", title:" عروس البحر", img:"images/yafa.jpeg"},
    {name:" حيفا", title:" عروس الكرمل", img:"images/heafa.jpeg"},
    {name:" الخليل", title:"مدينة الاباء", img:"images/hebron.jpeg"},
    {name:"بيت لحم", title:"مدينة الميلاد", img:"images/beat laheam.jpeg"},
    {name:" جنين", title:"عش الشهداء", img:"images/jenean.jpeg"},
    {name:"طول كرم", title:"خضراء فلسطين", img:"images/toal karem.jpeg"},
    {name:" قلقيلية", title:"مدينة البرتقال", img:"images/qalaelia.jpeg"},
    {name:" أريحا", title:"مدينة القمر", img:"images/jericho.jpeg"},
    {name:"رام الله", title:"عروس المصايف", img:"images/ramallah.jpeg"},
    {name:" سلفيت", title:"سلة خبز فلسطين", img:"images/salfeat.jpeg"},
    {name:" طوباس", title:"سلة الغذاء", img:"images/tobas.jpeg"},
    {name:"بيت جالا", title:"مدينة الكرمة", img:"images/beatjala.jpeg"},
    {name:"بيت ساحور", title:"مدينة الرعاء", img:"images/beat sahour.jpeg"}
];


const container = document.getElementById("city-container");

let currentIndex = 0;

function createCards(){

    cities.forEach((city,index)=>{

        const card = document.createElement("div");

        card.className = "card";

        if(index === 0){
            card.classList.add("left");
        }

        if(index === 1){
            card.classList.add("center");
        }

        if(index === 2){
            card.classList.add("right");
        }

        card.innerHTML = `

            <div class="city-img-frame">

                <img src="${city.img}"
                     class="city-image">

                <img src="images/decoration.png"
                     class="gate-frame">

            </div>

            <h3>${city.name}</h3>

            <p>${city.title}</p>

            <button class="explore-btn">
                أدخل الى ${city.name}
            </button>

        `;

        container.appendChild(card);
    });

}


let position = 0;

function updateCards(){

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        card.classList.remove(
            "left",
            "center",
            "right",
            "hidden"
        );

    });

    const total = cards.length;

    const left =
        (position) % total;

    const center =
        (position + 1) % total;

    const right =
        (position + 2) % total;

    cards.forEach((card,index)=>{

        if(index === left){

            card.classList.add("left");

        }

        else if(index === center){

            card.classList.add("center");

        }

        else if(index === right){

            card.classList.add("right");

        }

        else{

            card.classList.add("hidden");

        }

    });

}

function changeCity(step){

    const cards =
        document.querySelectorAll(".card");

    position =
        (position + step + cards.length)
        % cards.length;

    updateCards();
}

createCards();

updateCards();




createCards();




