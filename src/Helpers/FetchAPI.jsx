const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default async function FetchAPI(apiEndPoint, data, method) {

    const options = {
        method: method || "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: 'include'
    }

    if(method !== "GET") {
        options.body = JSON.stringify(data);
    }

    const url = `${BASE_URL}/${apiEndPoint}`;
    try {
        const result = await fetch(url, options);
        const response = await result.json();
        // if(result.status != 200)
        if(!result.ok)
            throw new Error(response.message || "Something went wrong");
        return response;
    } catch(err) {
        throw new Error(err.message || "Something went wrong")
    }
}