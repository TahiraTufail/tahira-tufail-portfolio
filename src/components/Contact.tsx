import { useState, type ChangeEvent, type FormEvent } from "react";
import contactImg from "../assets/img/contact-img.svg";
import 'animate.css';
import TrackVisibility from 'react-on-screen';
import './Contact.css';

interface FormDetails {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    message: string;
}

interface Status {
    success?: boolean;
    message?: string;
}

export const Contact = () => {
    const formInitialDetails: FormDetails = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: ''
    }
    const [formDetails, setFormDetails] = useState<FormDetails>(formInitialDetails);
    const [buttonText, setButtonText] = useState('Send');
    const [status, setStatus] = useState<Status>({});

    const onFormUpdate = (category: keyof FormDetails, value: string) => {
        setFormDetails({
            ...formDetails,
            [category]: value
        })
    }

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, category: keyof FormDetails) => {
        onFormUpdate(category, e.target.value);
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setButtonText("Sending...");
        // Mock fetch since server might not be running or needs adaptation
        try {
            let response = await fetch("http://localhost:5000/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json;charset=utf-8",
                },
                body: JSON.stringify(formDetails),
            });
            setButtonText("Send");
            let result = await response.json();
            setFormDetails(formInitialDetails);
            if (result.code == 200) {
                setStatus({ success: true, message: 'Message sent successfully' });
            } else {
                setStatus({ success: false, message: 'Something went wrong, please try again later.' });
            }
        } catch (error) {
            setButtonText("Send");
            setStatus({ success: false, message: 'Something went wrong, please try again later.' });
        }
    };

    return (
        <section className="contact" id="connect">
            <div className="container">
                <div className="row align-items-center">
                    <div className="contact-img-col">
                        <TrackVisibility>
                            {({ isVisible }) =>
                                <img className={isVisible ? "animate__animated animate__zoomIn" : ""} src={contactImg} alt="Contact Us" />
                            }
                        </TrackVisibility>
                    </div>
                    <div className="contact-form-col">
                        <TrackVisibility>
                            {({ isVisible }) =>
                                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                                    <h2>Get In Touch</h2>
                                    <form onSubmit={handleSubmit}>
                                        <div className="row">
                                            <div className="contact-input-col half">
                                                <input type="text" value={formDetails.firstName} placeholder="First Name" onChange={(e) => handleInputChange(e, 'firstName')} />
                                            </div>
                                            <div className="contact-input-col half">
                                                <input type="text" value={formDetails.lastName} placeholder="Last Name" onChange={(e) => handleInputChange(e, 'lastName')} />
                                            </div>
                                            <div className="contact-input-col half">
                                                <input type="email" value={formDetails.email} placeholder="Email Address" onChange={(e) => handleInputChange(e, 'email')} />
                                            </div>
                                            <div className="contact-input-col half">
                                                <input type="tel" value={formDetails.phone} placeholder="Phone No." onChange={(e) => handleInputChange(e, 'phone')} />
                                            </div>
                                            <div className="contact-input-col">
                                                <textarea rows={6} value={formDetails.message} placeholder="Message" onChange={(e) => handleInputChange(e, 'message')}></textarea>
                                                <button type="submit"><span>{buttonText}</span></button>
                                            </div>
                                            {
                                                status.message &&
                                                <div className="contact-input-col">
                                                    <p className={status.success === false ? "danger" : "success"}>{status.message}</p>
                                                </div>
                                            }
                                        </div>
                                    </form>
                                </div>}
                        </TrackVisibility>
                    </div>
                </div>
            </div>
        </section>
    )
}
