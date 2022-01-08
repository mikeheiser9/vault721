import LpHeader from "../components/LpHeader"
import LpWelcome from "../components/LpWelcome"
import LpUpcoming from "../components/LpUpcoming"
import LpStayUpdated from "../components/LpStayUpdated"

export default function UnderConstruction() {
    return (
        <div className="lp-cont">
            {/* <LpHeader /> */}
            <LpWelcome />
            <LpUpcoming />
            <LpStayUpdated />
        </div>
    )
}