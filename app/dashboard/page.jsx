
import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/route";
import LogoutButton  from "../../components/logoutButtons"

export default async function Dashboard (){
    
    const session = await getServerSession(authOptions);
    console.log(session, "dashboed email and password")
    
    if(!session){
       return <p> you must be login first </p>
    }

    return (
        <>
        <div>
            <h1>Wellcom {session.user.name}</h1>
            <p>your email: {session.user.email}</p>
        </div>
        <div>
            <LogoutButton/>
        </div>
        </>
    )
}
