export async function createRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`, {
            method: "POST",
            headers: {
                "authorization": localStorage.getItem("token") ?? import.meta.env.VITE_SITE_PUBLIC_KEY,
                "content-type": "application/json"
            },
            body: JSON.stringify(payload)
        })
        response = await response.json()
        return response.data??[]
    } catch (error) {
        console.log(error)
    }
}

export async function createMultipartRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`, {
            method: "POST",
            headers: {
                "authorization": localStorage.getItem("token") ?? import.meta.env.VITE_SITE_PUBLIC_KEY
            },
            body: payload
        })
        response = await response.json()
        return response.data ?? []
    } catch (error) {
        console.log(error)
    }
}

export async function getRecord(collection) {
    try {
        let url = `${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`
        if (collection === "cart" || collection === "wishlist" || (collection === "checkout" && window.location.pathname === "/orders"))
            url = `${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/user/${localStorage.getItem("userid")}`
        let response = await fetch(url, {
            method: "GET",
            headers: {
                "authorization": localStorage.getItem("token") ?? import.meta.env.VITE_SITE_PUBLIC_KEY,
                "content-type": "application/json"
            }
        })
        response = await response.json()
        return response.data ?? []
    } catch (error) {
        console.log("Error", error)
    }
}

//If Record Doesn't Contain Any Image
export async function updateRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${payload._id}`, {
            method: "PUT",
            headers: {
                "authorization": localStorage.getItem("token") ?? import.meta.env.VITE_SITE_PUBLIC_KEY,
                "content-type": "application/json"
            },
            body: JSON.stringify(payload)
        })
        response = await response.json()
        return response.data??[]
    } catch (error) {
        console.log(error)
    }
}

//If Record Contain Any Image
export async function updateMultipartRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${payload.get('_id')}`, {
            method: "PUT",
            headers: {
                "authorization": localStorage.getItem("token") ?? import.meta.env.VITE_SITE_PUBLIC_KEY,
            },
            body: payload
        })
        response = await response.json()
        return response.data??[]
    } catch (error) {
        console.log(error)
    }
}

export async function deleteRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${payload._id}`, {
            method: "DELETE",
            headers: {
                "authorization": localStorage.getItem("token") ?? import.meta.env.VITE_SITE_PUBLIC_KEY,
                "content-type": "application/json"
            }
        })
        response = await response.json()
        return response.data??[]
    } catch (error) {
        console.log(error)
    }
}