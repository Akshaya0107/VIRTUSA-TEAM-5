async function fetchData() {
    const api1 = fetch("https://jsonplaceholder.typicode.com/posts/1");
    const api2 = fetch("https://jsonplaceholder.typicode.com/posts/2");
    const api3 = fetch("https://jsonplaceholder.typicode.com/posts/3");

    const responses = await Promise.all([api1, api2, api3]);

    const data = await Promise.all(
        responses.map(response => response.json())
    );

    console.log(data);
}

fetchData();