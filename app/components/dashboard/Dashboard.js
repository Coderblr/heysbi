import { useState } from "react";
import { Menu, LogOut } from "lucide-react";
import { styles } from "../../styles/AppStyles";
import Sidebar from "./Sidebar";
import HomeView from "./HomeView";
import CifCreationView from "./CifCreationView";
import DepositAccountView from "./DepositAccountView";
import LoanAccountView from "./LoanAccountView";
import CcodAccountView from "./CcodAccountView";
import CkycView from "./CkycView";
import SocialAttributeView from "./SocialAttributeView";

export default function Dashboard({ user, onLogout }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [activeService, setActiveService] = useState("home");

    const renderContent = () => {
        switch (activeService) {
            case "home":
                return <HomeView user={user} />;
            case "cif":
                return <CifCreationView />;
            case "deposit":
                return <DepositAccountView />;
            case "loan":
                return <LoanAccountView />;
            case "ccod":
                return <CcodAccountView />;
            case "ckyc":
                return <CkycView />;
            case "social":
                return <SocialAttributeView />;
            default:
                return <HomeView user={user} />;
        }
    };

    return (
        <div style={styles.dashboardContainer}>
            <nav style={styles.dashboardNav}>
                <div style={styles.dashNavLeft}>
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} style={styles.menuBtn}>
                        <Menu size={24} />
                    </button>
                    <div style={styles.navBrand}>
                        <div style={styles.logoCircleSmall}>SBI</div>
                        <span style={styles.brandTextSmall}>Test Data Platform</span>
                    </div>
                </div>

                <div style={styles.dashNavRight}>
                    <div style={styles.userInfo}>
                        <div style={styles.userAvatar}>
                            {user?.first_name?.[0] || "U"}
                        </div>
                        <div style={styles.userDetails}>
                            <span style={styles.userNameNav}>{user?.first_name} {user?.last_name}</span>
                            <span style={styles.userRole}>Dept: {user?.department_code}</span>
                        </div>
                    </div>
                    <button onClick={onLogout} style={styles.logoutBtnNav} title="Logout">
                        <LogOut size={18} />
                    </button>
                </div>
            </nav>

            <div style={styles.mainContainer}>
                <Sidebar
                    sidebarOpen={sidebarOpen}
                    activeService={activeService}
                    setActiveService={setActiveService}
                />

                <main style={styles.content}>
                    {renderContent()}
                </main>
            </div>
        </div>
    );
}
