export default async function FetchAPI(apiEndPoint, data, method) {

    const withBody = {
        method: method || "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: 'include',     // To save cookies in browser even for this cross - origin request
        body: JSON.stringify(data)  
    }


    const withoutBody = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        credentials: 'include'     // To save cookies in browser even for this cross - origin request
    }

    const url = `http://localhost:3000/${apiEndPoint}`;
    const options = method === "GET" ? withoutBody : withBody;
    const result = await fetch(url, options);
    const response = await result.json();
    return response;
}