import axios from "axios";

const AuthenticateUserDataService = async (username, password) => {
  try {
    const res = await axios.post(
      "http://localhost:8090/authenticate",
      { username, password },
      {
        headers: {
          "Content-Type": "application/json", // Explicitly set
        },
      }
    );

    if (res?.data) {
      console.log("JWT Token:", res.data);
      return res;
    }
  } catch (err) {
    if (err.response) {
      console.error("Error Response:", err.response.data);
      return err.response.data; // You may return more structured error
    } else if (err.request) {
      console.error("No Response:", err.request);
    } else {
      console.error("Axios Error:", err.message);
    }
    return null;
  }
};

export default AuthenticateUserDataService;
