import './config'
import axios from 'axios'
import { jwtDecode } from 'jwt-decode';

function DecodeToken(token) {
    const decoded = jwtDecode(token);
    return decoded
}

export async function Login(numberPhone) {
    const url = `${global.config.host}/auth/login/`
    const data = {
        "phone_number": numberPhone
    }
    const headers = {
        'Content-Type': 'application/json',
    }
    return axios.post(url, data, { headers: headers })
    .then(response => {
        const info = DecodeToken(response.data.access)
        return {status: response.status, result: { 
            token: response.data.access, 
            refresh: response.data.refresh,
            branch: info.branch_id,
            id: info.user_id,
            role: info.role,
            is_senior: info.is_senior
        }}
    }).catch(err => {
        return {status: err.response.status, result: null}
    })
}

export async function RefreshToken(refresh) {
    const url = `${global.config.host}/auth/token/refresh/`
    const data = {
        "refresh": refresh
    }
    const headers = {
        'Content-Type': 'application/json',
    }
    return axios.post(url, data, { headers: headers })
    .then(response => {
        return {status: response.status, result: response}
    }).catch( err => {
        return {status: err.response.status, result: null}
    })
}

export async function GetGroupsPage(token, refresh, page) {
    const url = `${global.config.host}/groups/?page=${page}`
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }
    return axios.get(url, { headers: headers })
    .then(response => {
        return {status: response.status, result: response.data}
    })
    .catch(async (err) => {
        if (err.response.status === 401) { 
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        } else {
            return {status: 500, result: null}
        }
    })
}

export async function GetGroups(token, refresh) {
    let page = 1
    let groups = []
    let next = true
    while(next) {
        let groups_page_res = await GetGroupsPage(token, refresh, page)
        if (groups_page_res.status === 200){
            groups = groups.concat(groups_page_res.result.results)
            page += 1
            next = groups_page_res.result.next
        } else {
            return groups_page_res
        }
    }
    return {status: 200, result: groups}
}


export async function GetBranches(token, refresh) {
    const url = `${global.config.host}/branches/`
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }

    return axios.get(url, {headers: headers}).then(response => {
        return {status: response.status, result: response.data}
    }).catch (async (err) => {
        if (err.response.status === 401) {
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        }
        return {status: err.response.status, result: null}
    })
}

export async function GetBranchLocations(token, refresh, branch=undefined) {
    let url = `${global.config.host}/locations/`
    if (branch !== undefined) {
        url = `${global.config.host}/locations/?branch_id=${branch}`
    }
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }

    return axios.get(url, {headers: headers}).then(response => {
        return {status: response.status, result: response.data}
    }).catch (async (err) => {
        if (err.response.status === 401) {
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        }
        return {status: err.response.status, result: null}
    })
}

export async function GetClientsPage(token, refresh, page, size) {
    const url = `${global.config.host}/clients/?page=${page}&size=${size}`
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }
    return axios.get(url, { headers: headers })
    .then(response => {
        return {status: response.status, result: response.data}
    })
    .catch(async (err) => {
        if (err.response.status === 401) { 
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        } else {
            return {status: 500, result: null}
        }
    })
}

export async function GetClients(token, refresh) {
    let page = 1
    let clients = []
    let next = true
    while(next) {
        let clients_page_res = await GetClientsPage(token, refresh, page, 50)
        if (clients_page_res.status === 200){
            let clients_page = clients_page_res.result.results
            for (let i = 0; i < clients_page.length; i++) { 
                clients_page[i]["page"] = page
            }
            clients = clients.concat(clients_page)
            page += 1
            next = clients_page_res.result.next
        } else {
            return clients_page_res
        }
    }
    return {status: 200, result: clients}
}

export async function GetGroupClients(token, refresh, id) {
    const url = `${global.config.host}/groups/${id}/clients/`
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }

    return axios.get(url, {headers: headers}).then(response => {
        return {status: response.status, result: response.data}
    }).catch (async (err) => {
        if (err.response.status === 401) {
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        }
        return {status: err.response.status, result: null}
    })
}

export async function GetGroupsInfo(token, refresh, id) {
    const url = `${global.config.host}/groups/${id}/`
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }
    return axios.get(url, { headers: headers })
    .then(response => {
        return {status: response.status, result: response.data}
    })
    .catch(async (err) => {
        if (err.response.status === 401) { 
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        } else {
            return {status: 500, result: null}
        }
    })
}


export async function GetCategories(token, refresh) {
    const url = `${global.config.host}/categories/`
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }
    return axios.get(url, { headers: headers })
    .then(response => {
        return {status: response.status, result: response.data}
    })
    .catch(async (err) => {
        if (err.response.status === 401) { 
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        } else {
            return {status: 500, result: null}
        }
    })
}

export async function GetCategory(token, refresh, id) {
    const url = `${global.config.host}/categories/${id}/`
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }
    return axios.get(url, { headers: headers })
    .then(response => {
        return {status: response.status, result: response.data}
    })
    .catch(async (err) => {
        if (err.response.status === 401) { 
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        } else {
            return {status: 500, result: null}
        }
    })
}

export async function GetCategoriesWithModules(token, refresh) {
    return GetCategories(token, refresh).then(async (res) => {
        if (res.status === 200) {
            let categories = res.result.toReversed()
            for (let i = 0; i < categories.length; i++) {
                let c = await GetCategory(token, refresh, categories[i].id)
                categories[i].subcategories = c.result.subcategories
            }
            return {status: 200, result: categories}
        } else {
            return res
        }
    })
}

export async function GetAvailableModules(token, refresh) {
    const url = `${global.config.host}/modules/tutor/`
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }
    return axios.get(url, { headers: headers })
    .then(response => {
        return {status: response.status, result: response.data}
    })
    .catch(async (err) => {
        if (err.response.status === 401) { 
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        } else {
            return {status: 500, result: null}
        }
    })
}

export async function GetClientReviewsPage(token, refresh, page, size, client_id) {
    const url = `${global.config.host}/reviews/${client_id}/?page=${page}&size=${size}`
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }
    return axios.get(url, { headers: headers })
    .then(response => {
        return {status: response.status, result: response.data}
    })
    .catch(async (err) => {
        if (err.response.status === 401) { 
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        } else {
            return {status: 500, result: null}
        }
    })
}

export async function GetClientReviews(token, refresh, client_id) {
    let page = 1
    let reviews = []
    let next = true
    while(next) {
        let reviews_page_res = await GetClientReviewsPage(token, refresh, page, 50, client_id)
        if (reviews_page_res.status === 200){
            let reviews_page = reviews_page_res.result.results
            reviews = reviews.concat(reviews_page)
            page += 1
            next = reviews_page_res.result.next
        } else {
            return reviews_page_res
        }
    }
    return {status: 200, result: reviews}
}

export async function GetClientResumesPage(token, refresh, page, size, client_id) {
    const url = `${global.config.host}/resumes/client/${client_id}/?page=${page}&size=${size}`
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }
    return axios.get(url, { headers: headers })
    .then(response => {
        return {status: response.status, result: response.data}
    })
    .catch(async (err) => {
        if (err.response.status === 401) { 
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        } else {
            return {status: 500, result: null}
        }
    })
}

export async function GetClientResumes(token, refresh, client_id) {
    let page = 1
    let resumes = []
    let next = true
    while(next) {
        let resumes_page_res = await GetClientResumesPage(token, refresh, page, 50, client_id)
        if (resumes_page_res.status === 200){
            let resumes_page = resumes_page_res.result
            resumes = resumes.concat(resumes_page)
            page += 1
            next = resumes_page_res.result.next
        } else {
            return resumes_page_res
        }
    }
    return {status: 200, result: resumes}
}

export async function AddNewResume(token, refresh, client_crm_id, content) {
    const url = `${global.config.host}/resumes/`
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }
    const data = {
        "student_crm_id": client_crm_id,
        "content": content
    }
    return axios.post(url, data, { headers: headers })
    .then(response => {
        return {status: response.status, result: response.data}
    })
    .catch(async (err) => {
        if (err.response.status === 401) { 
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        } else {
            return {status: 500, result: null}
        }
    })
}

export async function DeleteResume(token, refresh, id) {
    const url = `${global.config.host}/resumes/${id}/`
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }
    return axios.delete(url, { headers: headers })
    .then(response => {
        return {status: response.status, result: response.data}
    })
    .catch(async (err) => {
        if (err.response.status === 401) { 
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        } else {
            return {status: 500, result: null}
        }
    })
}

export async function EditResume(token, refresh, id, new_content, new_is_verified) {
    const url = `${global.config.host}/resumes/${id}/`
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
    }
    const data = {
        "content": new_content,
        "is_verified": new_is_verified
    }
    return axios.put(url, data, { headers: headers })
    .then(response => {
        return {status: response.status, result: response.data}
    })
    .catch(async (err) => {
        if (err.response.status === 401) { 
            const new_token = await RefreshToken(refresh)
            if (new_token.result !== null) {
                return {status: 401, result: new_token.result.data.access}
            } else {
                return {status: 500, result: null}
            }
        } else {
            return {status: 500, result: null}
        }
    })
}
