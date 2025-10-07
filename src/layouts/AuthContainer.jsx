import axios from "axios";
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

const AuthContainer = ({ children }) => {
    const navigator = useNavigate();
    useEffect(() => {
        const token = sessionStorage.getItem('token');
        // if (token) {
        //     navigator('/');
        // }
        const checkToken = async () => {
            try {
                const res = await axios.post(import.meta.env.VITE_API_URL + '/users/check-auth', null, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                if (res.status != 200) {
                    navigator('/login');
                }
            } catch (err) {
                console.log(err)
                navigator('/login');
            }
        }
        checkToken();
    }, [navigator])
    return (
        <div className="">
            {children}
        </div>)
}

export default AuthContainer