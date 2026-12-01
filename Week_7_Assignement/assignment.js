
// Question 1: Block Scoping and Immutability

const serverConfig = {
    port: 3000,
    env: "development"
};

// Change the port property
serverConfig.port = 8080;

// Add a new property
serverConfig.timeout = 5000;

console.log(serverConfig);

// Explanation:
// The const keyword prevents me from reassigning
// the entire object, but I can still change its
// properties and add new properties.
// This does not cause a TypeError because the
// object reference remains the same.



// Question 2: DOM Creation and Event Delegation

if (typeof document !== "undefined") {

    document.addEventListener("DOMContentLoaded", () => {

        const addTaskBtn = document.getElementById("addTaskBtn");
        const taskInput = document.getElementById("taskInput");
        const taskList = document.getElementById("taskList");

        if (!addTaskBtn || !taskInput || !taskList) return;

        addTaskBtn.addEventListener("click", () => {

            const taskText = taskInput.value.trim();

            if (taskText === "") return;

            const li = document.createElement("li");
            li.textContent = taskText + " ";

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete-btn";

            li.appendChild(deleteBtn);
            taskList.appendChild(li);

            taskInput.value = "";
        });

        taskList.addEventListener("click", (event) => {

            if (event.target.classList.contains("delete-btn")) {
                event.target.closest("li").remove();
            }

        });
    });
}

// Explanation:
// This code allows the user to enter and add tasks.
// Each task has a Delete button.
// Event delegation allows the parent list to detect
// clicks and remove the selected task.
// The document check prevents errors in Node.js.


// Question 3: Asynchronous Chaining with Promises

function processOrder(orderId) {

    return new Promise((resolve, reject) => {

        if (!orderId || orderId < 0) {
            reject(new Error("Invalid Order ID"));
            return;
        }

        setTimeout(() => {

            console.log(
                `Verifying inventory for order ${orderId}...`
            );

            setTimeout(() => {

                console.log("Processing payment...");

                setTimeout(() => {

                    resolve({
                        orderId,
                        status: "SUCCESS",
                        timestamp: new Date().toISOString()
                    });

                }, 500);

            }, 500);

        }, 500);
    });
}

async function completeOrder() {

    try {

        const confirmation = await processOrder(101);
        console.log("Order confirmation:", confirmation);

    } catch (error) {

        console.error(error.message);

    } finally {

        console.log("Order processing finished.");
    }
}

completeOrder();

// Explanation:
// A Promise handles operations that take time.
// Each setTimeout waits for 500 milliseconds.
// The await keyword waits for the final result.
// The try block runs the order process.
// The catch block handles any errors.
// The finally block runs whether the order
// succeeds or fails.


// Question 4: Advanced Array Transformations

const transactions = [
    { id: 101, item: "Laptop", status: "completed", price: 1200 },
    { id: 102, item: "Mouse", status: "cancelled", price: 25 },
    { id: 103, item: "Keyboard", status: "completed", price: 100 },
    { id: 104, item: "Monitor", status: "pending", price: 300 },
    { id: 105, item: "Headphones", status: "completed", price: 150 }
];

const totalRevenue = transactions
    .filter(transaction => transaction.status !== "cancelled")

    .map(transaction => ({
        ...transaction,
        taxedAmount: transaction.price * 1.08
    }))

    .reduce((total, transaction) => {

        if (transaction.status === "completed") {
            return total + transaction.taxedAmount;
        }

        return total;

    }, 0);

console.log("Total Revenue: $" + totalRevenue.toFixed(2));

// Explanation:
// filter() removes cancelled transactions.
// map() adds 8% tax to the remaining transactions.
// reduce() calculates the total revenue from
// completed transactions only.
// Cancelled and pending transactions are not
// included in the final revenue.
