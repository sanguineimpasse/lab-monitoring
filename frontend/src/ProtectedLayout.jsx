import { NavLink, Outlet } from "react-router";

function NavButton({ 
	to, 
	linkName = "default title"
}){ 
	const buttonStyle = "border-2 rounded-2xl p-1 px-2 hover:bg-green-300 cursor-pointer"
	return ( 
		<NavLink to={to} end> 
			{({ isActive }) => ( 
				<button type="button" className={`${isActive?"bg-green-200":""} ${buttonStyle}`}>{linkName}</button>
			)} 
		</NavLink> 
	); 
}
function NavBar() {
	return(
		<div className="flex flex-row p-2 gap-2">
			{/* <h1 className="text-xl self-center pr-1">DETECTS</h1> */}
			<NavButton to="/dashboard" linkName="Dashboard"/>
			<NavButton to="/monitoring" linkName="Monitoring"/>
			<NavButton to="/tracking" linkName="Tracking"/>
			<NavButton to="/users" linkName="User Management"/>
		</div>
	)
}

function ProtectedLayout(){
	return(
		<div className="
			flex 
			flex-col 
			w-dvw 
			h-dvh
		">
			<NavBar/>
			<Outlet/>
		</div>
	)
}

export default ProtectedLayout;