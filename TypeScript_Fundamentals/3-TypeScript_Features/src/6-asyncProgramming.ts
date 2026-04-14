import axios from "axios"
export const asyncProgramming = () => {
    console.log("=====Async Programming Demo =====");

    const myPromise = new Promise<string>((resolve, reject) => {
        setTimeout(() => {
            const success = true; // Change to false to test rejection
            if (success) {
                resolve("Promise resolved successfully!");
            } else {
                reject("Promise rejected!");
            }
        }, 2000);
    });

    myPromise
        .then((result) => {
            console.log(result);
        })
        .catch((error) => {
            console.error(error);
        });

    const myPromise2 = new Promise<number>((resolve, reject) => {
        setTimeout(() => {
            const success = true; // Change to false to test rejection
            if (success) {
                resolve(42);
            } else {
                reject("Promise rejected!");
            }
        }, 1500);
    });

    myPromise2
        .then((result) => {
            console.log("Promise 2 Result:", result);
        })
        .catch((error) => {
            console.error("Promise 2 Error:", error);
        });


    // Async/Await
    //async and await

    async function fetchData(): Promise<string> {
        return "Data Fetched"
    }

    console.log(fetchData())


    async function fetchUser(id: number): Promise<string> {

        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (id === 1) {
                    resolve("Denis Wachira")
                } else {
                    reject("User not found")
                }
            }, 3000)
        })

    }

    async function getUserData(id: number): Promise<void> {
        try {
            const user = await fetchUser(id);
            console.log(user)
        } catch (error) {
            console.error(error)
        }
    }

    getUserData(3)

    const fetchAPI = async (id: number): Promise<void> => {
        try {
            const url = `https://jsonplaceholder.typicode.com/users/${id}`
            const response = await axios.get(url)

            const data = response.data
            console.log(data)
        } catch (error) {
            console.error(error)
        }
    }

    fetchAPI(4)
};