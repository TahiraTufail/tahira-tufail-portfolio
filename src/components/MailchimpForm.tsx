import MailchimpSubscribe from "react-mailchimp-subscribe";
import { Newsletter } from "./Newsletter";

export const MailchimpForm = () => {
    const vitePostUrl = `${import.meta.env.VITE_MAILCHIMP_URL}?u=${import.meta.env.VITE_MAILCHIMP_U}&id=${import.meta.env.VITE_MAILCHIMP_ID}`;

    // If env variables are undefined, MailchimpSubscribe might fail but app won't crash necessarily.

    return (
        <>
            <MailchimpSubscribe
                url={vitePostUrl}
                render={({ subscribe, status, message }) => (
                    <Newsletter
                        status={status}
                        message={message as string}
                        onValidated={formData => subscribe(formData)}
                    />
                )}
            />
        </>
    )
}
