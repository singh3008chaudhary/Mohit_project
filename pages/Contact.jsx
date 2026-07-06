import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom"

export default function Contact() {
    let navigate = useNavigate();
    return (
        <div
            style={{
                maxWidth: "1000px",
                margin: "40px auto",
                padding: "20px",
                fontFamily: "Arial",
            }}
        >
            <h1
                style={{
                    textAlign: "center",
                    color: "#8a9ab1",
                    marginBottom: "30px",
                }}
            >
                Contact Us
            </h1>

            <div
                style={{
                    display: "flex",
                    gap: "30px",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                }}
            >
                {/* Contact Form */}
                <div
                    style={{
                        flex: "1",
                        minWidth: "350px",
                        background: "#fff",
                        padding: "20px",
                        borderRadius: "10px",
                        boxShadow: "0 0 10px rgba(176, 167, 167, 0.2)",
                    }}
                >
                    <input
                        type="text"
                        placeholder="Your Name"
                        style={{
                            width: "100%",
                            padding: "12px",
                            marginBottom: "15px",
                            border: "1px solid #ccc",
                            borderRadius: "6px",
                            boxSizing: "border-box",
                        }}
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        style={{
                            width: "100%",
                            padding: "12px",
                            marginBottom: "15px",
                            border: "1px solid #ccc",
                            borderRadius: "6px",
                            boxSizing: "border-box",
                        }}
                    />

                    <textarea
                        rows="5"
                        placeholder="Your Message"
                        style={{
                            width: "100%",
                            padding: "12px",
                            marginBottom: "15px",
                            border: "1px solid #ccc",
                            borderRadius: "6px",
                            resize: "none",
                            boxSizing: "border-box",
                        }}
                    ></textarea>

                    <button
                        style={{
                            width: "100%",
                            padding: "12px",
                            backgroundColor: "#1b1b1c",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontSize: "16px",
                        }}
                    >
                        Send Message
                    </button>
                </div>

                {/* Contact Info */}
                <div
                    style={{
                        flex: "1",
                        minWidth: "300px",
                        background: "#2f3135",
                        color: "white",
                        padding: "20px",
                        borderRadius: "10px",
                        boxShadow: "0 0 10px rgba(149, 146, 146, 0.2)",
                    }}
                >
                    <h2>Get In Touch</h2>

                    <p
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            marginTop: "20px",
                        }}
                    >
                        <FaMapMarkerAlt />
                        New Delhi, India
                    </p>

                    <p
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                        }}
                    >
                        <FaPhoneAlt />
                        +91 9876543210
                    </p>

                    <p
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                        }}
                    >
                        <FaEnvelope />
                        hotelhub@gmail.com
                    </p>
                    <Outlet />
                </div>
            </div>
        </div>
    );
}


