

const productForm = document.getElementById("productForm");

if (productForm) {
    productForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const product = {
            name: document.getElementById("pname").value,
            description: document.getElementById("pdesc").value,
            price: document.getElementById("pprice").value,
            image: document.getElementById("pimage").value
        };

        try {
            const res = await fetch("http://localhost:5000/api/admin/add-product", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(product)
            });

            const data = await res.json();
            alert(data.message);
            productForm.reset();

        } catch (error) {
            alert("Error connecting to server");
        }
    });
}


async function getUsers() {
    const res = await fetch("http://localhost:5000/api/admin/users");
    const data = await res.json();

    let output = "";
    data.forEach(user => {
        output += `
        <div>
            <p><strong>Name:</strong> ${user.name}</p>
            <p><strong>Email:</strong> ${user.email}</p>
        </div>`;
    });

    document.getElementById("users").innerHTML = output;
}



async function getOrders() {
    const res = await fetch("http://localhost:5000/api/admin/orders");
    const data = await res.json();

    let output = "";
    data.forEach(order => {
        output += `
        <div>
            <p><strong>User ID:</strong> ${order.userId}</p>
            <p><strong>Total:</strong> ₹${order.total}</p>
            <p><strong>Status:</strong> ${order.status}</p>
        </div>`;
    });

    document.getElementById("orders").innerHTML = output;
}