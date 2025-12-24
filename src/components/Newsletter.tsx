import { useState, useEffect, type FormEvent } from "react";
// import { Alert } from "react-bootstrap";
import './Footer.css';

interface NewsletterProps {
    status: string | null;
    message: string | null;
    onValidated: (formData: any) => void;
}

export const Newsletter = ({ status, message, onValidated }: NewsletterProps) => {
    const [email, setEmail] = useState('');

    useEffect(() => {
        if (status === 'success') clearFields();
    }, [status])

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        email &&
            email.indexOf("@") > -1 &&
            onValidated({
                EMAIL: email
            })
    }

    const clearFields = () => {
        setEmail('');
    }

    return (
        <div className="col-lg-12">
            <div className="newsletter-bx wow slideInUp">
                <div className="row">
                    <div className="newsletter-text-col">
                        <h3>Subscribe to our Newsletter<br></br> & Never miss latest updates</h3>
                        {status === 'sending' && <div className="alert">Sending...</div>}
                        {status === 'error' && <div className="alert danger" dangerouslySetInnerHTML={{ __html: message as string }} />}
                        {status === 'success' && <div className="alert success" dangerouslySetInnerHTML={{ __html: message as string }} />}
                    </div>
                    <div className="newsletter-form-col">
                        <form onSubmit={handleSubmit}>
                            <div className="new-email-bx">
                                <input value={email} type="email" onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" />
                                <button type="submit">Submit</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
