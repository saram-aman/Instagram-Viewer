import { useEffect } from "react"
import withRouter from "./with-router"

interface JwtPayload {
    exp: number;
    [key: string]: any;
}

const parseJwt = (token: string): JwtPayload | null => {
    try{
        return JSON.parse(atob(token.split(".")[0]))
    } catch (e){
        return null
    }
}

interface AuthVerifyProps {
    logOut: () => void;
    router: {
        location: () => any;
    };
}

const AuthVerify = ({ logOut, router }: AuthVerifyProps): JSX.Element => {
    const location = router.location()

    useEffect(() => {
        const userString = localStorage.getItem('user')
        if(userString) {
            const user = JSON.parse(userString)
            const decodedJwt = parseJwt(user.token)
            if(decodedJwt && decodedJwt.exp * 1000 < Date.now()){
                logOut()
            }
        }
    }, [location, logOut])
    return <></>
}

export default withRouter(AuthVerify)