

import PoliciesPage from "../src/components/features/Policies/PoliciesComponent";
import { POLICES_DATA } from "../src/constant/constant";


export default function page(){
    return (
        <div className="bg-gray-50">
           <PoliciesPage category={POLICES_DATA.PRIVACY_POLICY} />
        </div>
    )
}