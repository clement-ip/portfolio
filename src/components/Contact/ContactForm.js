import React from 'react';
import { useForm } from "react-hook-form";
import { useForm as useFormspree } from "@formspree/react";
import './ContactForm.css';

const formspreeId = process.env.REACT_APP_FORMSPREE_URL;

function ContactForm(){
    // useFormspree throws without a form ID, which would take down the whole page.
    if (!formspreeId) {
        return(
            <div className="email-form">
                <p className="mb-0">The contact form is currently unavailable. Please reach out using one of the options above.</p>
            </div>
        );
    }

    return <FormspreeForm/>;
}

function FormspreeForm(){
    const [serverState, sendToFormspree] = useFormspree(formspreeId);
    const { register, handleSubmit, errors } = useForm();
 
    if (serverState.succeeded) {
        console.log('success!');
        return(
            <div className="email-form">
                <div className="sent-message">Your message has been sent. Thank you!</div>
            </div>
        );
    }

    return(
        <form onSubmit={handleSubmit(sendToFormspree)} method="POST" className="email-form">
            <p>Fields marked with * are required.</p>
            <div className="form-row">
                <div className="form-group col-md-6">
                    <label htmlFor="name">Name*:</label>
                    <input 
                        type="text"
                        name="name"
                        className="form-control"
                        id="name" 
                        data-rule="minlen:4" 
                        placeholder="First and Last"
                        ref={register({ 
                            required: true 
                        })}
                    />
                    {errors.name && <div className="validate">This field is required.</div>}
                </div>
                <div className="form-group col-md-6">
                    <label htmlFor="name">Email*:</label>
                    <input 
                        type="email"
                        className="form-control"
                        name="_replyto"
                        id="email"
                        data-rule="email"
                        placeholder="example@abc.com"
                        ref={register({ 
                            required: true,
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i
                            }
                        })}
                    />
                    {errors._replyto && <div className="validate">This field is required.<br/>Ensure email is in the correct format.</div>}
                </div>
            </div>
            <div className="form-group">
                <label htmlFor="name">Subject*:</label>
                <input 
                    type="text"
                    className="form-control"
                    name="_subject"
                    id="subject"
                    placeholder="What is your topic of discussion?"
                    ref={register({
                        required: true
                    })}
                />
                {errors._subject && <div className="validate">This field is required.</div> }
            </div>
            <div className="form-group">
                <label htmlFor="name">Message*:</label>
                <textarea 
                    className="form-control"
                    name="message"
                    rows="15"
                    placeholder="Write away!"
                    ref={register({
                        required: true
                    })}
                />
                {errors.message && <div className="validate">This field is required.</div> }
            </div>
            <div className="text-center">
                <button type="submit">Send Message</button>
            </div>
        </form>
        
    );
}

export default ContactForm;

