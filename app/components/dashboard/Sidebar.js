import { Home, FileText, DollarSign, Zap, User, TrendingUp, Shield, CreditCard, Users } from "lucide-react";
import { styles } from "../../styles/AppStyles";

export default function Sidebar({ sidebarOpen, activeService, setActiveService }) {
    if (!sidebarOpen) return null;

    return (
        <div style={{ ...styles.sidebar, width: "280px" }}>
            <div style={{ padding: "2rem" }}>
                <div style={styles.sidebarContent}>
                    <div style={styles.sidebarSection}>
                        <p style={styles.sidebarLabel}>Main Menu</p>
                        <button
                            onClick={() => setActiveService("home")}
                            style={{
                                ...styles.sidebarBtn,
                                backgroundColor: activeService === "home" ? "#e3f2fd" : "transparent",
                                color: activeService === "home" ? "#003478" : "#64748b",
                                fontWeight: activeService === "home" ? "600" : "400"
                            }}
                        >
                            <Home size={18} />
                            Dashboard
                        </button>
                    </div>

                    <div style={styles.sidebarSection}>
                        <p style={styles.sidebarLabel}>Services</p>
                        <button
                            onClick={() => setActiveService("cif")}
                            style={{
                                ...styles.sidebarBtn,
                                backgroundColor: activeService === "cif" ? "#e3f2fd" : "transparent",
                                color: activeService === "cif" ? "#003478" : "#64748b",
                                fontWeight: activeService === "cif" ? "600" : "400"
                            }}
                        >
                            <User size={18} />
                            CIF Creation
                        </button>
                        <button
                            onClick={() => setActiveService("deposit")}
                            style={{
                                ...styles.sidebarBtn,
                                backgroundColor: activeService === "deposit" ? "#e3f2fd" : "transparent",
                                color: activeService === "deposit" ? "#003478" : "#64748b",
                                fontWeight: activeService === "deposit" ? "600" : "400"
                            }}
                        >
                            <DollarSign size={18} />
                            Deposit Account
                        </button>
                        <button
                            onClick={() => setActiveService("loan")}
                            style={{
                                ...styles.sidebarBtn,
                                backgroundColor: activeService === "loan" ? "#e3f2fd" : "transparent",
                                color: activeService === "loan" ? "#003478" : "#64748b",
                                fontWeight: activeService === "loan" ? "600" : "400"
                            }}
                        >
                            <TrendingUp size={18} />
                            Loan Account
                        </button>
                        <button
                            onClick={() => setActiveService("ccod")}
                            style={{
                                ...styles.sidebarBtn,
                                backgroundColor: activeService === "ccod" ? "#e3f2fd" : "transparent",
                                color: activeService === "ccod" ? "#003478" : "#64748b",
                                fontWeight: activeService === "ccod" ? "600" : "400"
                            }}
                        >
                            <CreditCard size={18} />
                            CCOD Account
                        </button>
                        <button
                            onClick={() => setActiveService("ckyc")}
                            style={{
                                ...styles.sidebarBtn,
                                backgroundColor: activeService === "ckyc" ? "#e3f2fd" : "transparent",
                                color: activeService === "ckyc" ? "#003478" : "#64748b",
                                fontWeight: activeService === "ckyc" ? "600" : "400"
                            }}
                        >
                            <Shield size={18} />
                            CKYC
                        </button>
                        <button
                            onClick={() => setActiveService("social")}
                            style={{
                                ...styles.sidebarBtn,
                                backgroundColor: activeService === "social" ? "#e3f2fd" : "transparent",
                                color: activeService === "social" ? "#003478" : "#64748b",
                                fontWeight: activeService === "social" ? "600" : "400"
                            }}
                        >
                            <Users size={18} />
                            Social Attribute
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
