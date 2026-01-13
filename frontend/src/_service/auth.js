import { jwtDecode } from "jwt-decode";
import { API } from "../_api";

export const login = async ({ email, password }) => {
  try {
    const { data } = await API.post("/login", { email, password });
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const logout = async ({ token }) => {
  try {
    const { data } = await API.post(
      "/logout",
      { token },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      }
    );

    localStorage.removeItem("accessToken");
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export function useDecodeToken(token = null) {
  try {
    const realToken = token || localStorage.getItem("accessToken");

    if (!realToken) {
      console.warn("Token tidak tersedia");
      return null;
    }

    const decoded = jwtDecode(realToken);

    return {
      user_id: decoded.sub,
      role: decoded.role,
      exp: decoded.exp,
      iat: decoded.iat
    };

  } catch (err) {
    console.error("Token invalid:", err);
    return null;
  }
}

export const register = async ({ name, email, username, password, role }) => {
  try {
    const { data } = await API.post("/register", {
      name,
      email,
      username,
      password,
      role,
    });
    return data;
  } catch (error) {
    console.error("Register error:", error);
    throw error;
  }
};
