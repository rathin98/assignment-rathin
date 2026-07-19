const API_URL = 'http://localhost:8000/api';

const handleResponse = async (response) => {
    const contentType = response.headers.get("content-type");
    let data;
    if (contentType && contentType.indexOf("application/json") !== -1) {
        data = await response.json();
    } else {
        data = await response.text();
    }
    
    if (!response.ok) {
        const error = typeof data === 'object' ? (data.error || 'Something went wrong') : data;
        throw new Error(error);
    }
    return data;
};

export const staffApi = {
    getAll: (page = 1, limit = 10) => fetch(`${API_URL}/staff?page=${page}&limit=${limit}`).then(handleResponse),
    create: (staffData) => fetch(`${API_URL}/staff`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(staffData)
    }).then(handleResponse)
};

export const shiftApi = {
    getAll: (page = 1, limit = 10) => fetch(`${API_URL}/shifts?page=${page}&limit=${limit}`).then(handleResponse),
    create: (shiftData) => fetch(`${API_URL}/shifts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(shiftData)
    }).then(handleResponse),
    assign: (shiftId, staffId) => fetch(`${API_URL}/shifts/${shiftId}/assign`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ staff_id: staffId })
    }).then(handleResponse)
};
