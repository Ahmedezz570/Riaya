const API_URL = `${process.env.NEXT_PUBLIC_API_URL}departments`;


const getAuthHeader = () => {
  const token = localStorage.getItem("token"); 
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};


export const getAllDepartments = async () => {
  const res = await fetch(API_URL, {
    method: "GET",
//     headers: getAuthHeader(),
  });
  if (!res.ok) throw new Error("Failed to fetch departments");
  return await res.json();
};

// ✅ Get department by ID
export const getDepartmentById = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "GET",
    headers: getAuthHeader(),
  });
  if (!res.ok) throw new Error("Failed to fetch department");
  return await res.json();
};

// ✅ Create new department
export const createDepartment = async (data) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeader(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create department");
  return await res.json();
};

// ✅ Update department
export const updateDepartment = async (id, data) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: getAuthHeader(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update department");
  return await res.json();
};

// ✅ Delete department
export const deleteDepartment = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeader(),
  });
  if (!res.ok) throw new Error("Failed to delete department");
  return true;
};
