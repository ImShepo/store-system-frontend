import instance from "../../instance";

export const updateUser = async (data: any) => {
  let token = localStorage.getItem("userToken");
  let response = await instance({
    url: "/api/client/update",
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data,
  });

  return response.data;
};

export const getUser = async (userId: number) => {
  let token = localStorage.getItem("userToken");
  let response = await instance({
    url: `/api/users/${userId}`,
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};