interface User {
    id: number;
    username: string;
    email: string;
    isActive: boolean;
}

const currentUser: User = {
    id: 200,

}

myAsyncFun()
  .then((result)=>{
    console.log("success", result)
  })

  .catch((error)=>{
    console.log("failure", error)
  })



const usememoFun = useMemo(()=>{
    return results
},[])