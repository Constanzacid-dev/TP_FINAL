import Navbar from "../Components/Navbar/Navbar";
import Sidebar from "../Components/Sidebar/Sidebar";
import EmptyChat from "../Components/EmptyChat/EmptyChat";

export default function HomeScreen() {
    return (
        <div>
            <Sidebar/>
            <EmptyChat/>
        </div>
    )
}