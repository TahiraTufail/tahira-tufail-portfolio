/// <reference types="vite/client" />

declare module 'react-mailchimp-subscribe' {
    export interface MailchimpSubscribeProps {
        url: string;
        render: (props: { subscribe: (formData: any) => void; status: any; message: any }) => React.ReactNode;
    }
    const MailchimpSubscribe: React.FC<MailchimpSubscribeProps>;
    export default MailchimpSubscribe;
}

declare module 'react-multi-carousel';
