const filterItems = document.querySelectorAll(".cars-filter li");
const carItems = document.querySelectorAll(".car");
const carsContent = document.getElementById("cars-content");

filterItems.forEach(item => {
    item.onclick = () => {
        filterItems.forEach(el => el.classList.remove("active"));
        item.classList.add("active");

        const filterText = item.textContent.toLowerCase().trim();

        carItems.forEach(car => {
            if (
                filterText === "все марки" ||
                car.querySelector("h4").textContent.toLowerCase().includes(filterText)
            ) {
                car.style.display = "flex";
            } else {
                car.style.display = "none";
            }
        });
        carsContent.scrollIntoView({ behavior: "instant" });
    };
});

const carField = document.getElementById("car");
const nameField = document.getElementById("name");
const phoneField = document.getElementById("phone");

document.getElementById("order-action").addEventListener("click", function (e) {
    e.preventDefault();

    const fields = [carField, nameField, phoneField];
    let hasError = false;

    // Список доступных машин
    const validCars = [
        "BMW M5",
        "Lamborghini ",
        "Ferrari",
        "Porsche ",
        "Mercedes SL 55",
        "BMW Z4",
        "Mercedes C180 ",
        "Chevrolet Corvette Orange",
        "Audi R8",
        "Chevrolet Corvette White",
        "Ford Mustang"
    ];

    // Сбрасываем стиль ошибок
    fields.forEach(field => field.style.borderColor = "");

    // Проверка пустых полей
    fields.forEach(field => {
        if (field.value.trim() === "") {
            field.style.borderColor = "red";
            hasError = true;
        }
    });

    // Проверка машины
    const carName = carField.value.trim();
    if (!validCars.includes(carName)) {
        carField.style.borderColor = "red";
        hasError = true;
    }

    // Проверка телефона (минимум 10 цифр)
    const phone = phoneField.value.trim();
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
        phoneField.style.borderColor = "red";
        hasError = true;
    }

    // Если ошибок нет — отправка
    if (!hasError) {
        alert("Спасибо за заявку! Мы скоро с вами свяжемся.");
        fields.forEach(field => field.value = "");
    }
});
