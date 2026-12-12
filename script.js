const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    })
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    })
}



/* Card paage*/

  function updateCart() {

            let rows = document.querySelectorAll("#cart-items tr");
            let total = 0;

            rows.forEach(row => {

                let price = parseFloat(
                    row.querySelector(".price").textContent
                );

                let quantity = parseInt(
                    row.querySelector(".quantity").value
                );

                if (isNaN(quantity) || quantity < 1) {
                    quantity = 1;
                    row.querySelector(".quantity").value = 1;
                }

                let subtotal = price * quantity;

                row.querySelector(".subtotal").textContent =
                    subtotal.toFixed(2);

                total += subtotal;

            });

            document.getElementById("total").textContent =
                total.toFixed(2);

            document.getElementById("grand-total").textContent =
                total.toFixed(2);
        }

        function removeItem(button) {
            button.closest("tr").remove();
            updateCart();
        }

        updateCart();


        
        
        function changeQuantity(value) {

    let quantity = document.getElementById("quantity");

    let currentValue = parseInt(quantity.value) || 1;

    currentValue = currentValue + value;

    if (currentValue >= 1) {
        quantity.value = currentValue;
    }
}