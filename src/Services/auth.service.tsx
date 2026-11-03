import DataService from "./service";

class AuthServices {
    async Login(data: any) {
        return await DataService.Login(data)
            .then((response: any) => {
                if (response.data.statusCode === 200) {
                    localStorage.setItem('user', JSON.stringify(response.data.data));
                }
                return response;
            });
    }

    LogOut(){
        localStorage.removeItem('user')
    }

    async Register(data: any){
        return DataService.Register(data)
    }

    async GetCurrentUser(){
        const userString = await localStorage.getItem('user')
        if (userString) {
            return JSON.parse(userString)
        }
    }

    async VerifyOtp(data: any){
        return DataService.VerifyOtp(data)
            .then((response: any) => {
                if(response.data[0]?.token){
                    localStorage.setItem('user', JSON.stringify(response.data))
                }
                return response.data
            })
    }
}

export default new AuthServices();