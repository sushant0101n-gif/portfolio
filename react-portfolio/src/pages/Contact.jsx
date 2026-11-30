
import { useState } from "react";

function Contact() {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();

        console.log("Contact Form Submission:");
        console.log({
            name: name,
            message: message
        });

        setSubmitted(true);
        setName("");
        setMessage("");
    }

    function handleAnotherMessage() {
        setSubmitted(false);
    }

    return (
        <section className="contact-page" id="contact">
            <h1>Contact Me</h1>

            <p>
                Have a question or want to work together?
                Send me a message!
            </p>

            <div className="react-contact-form">
                <h3>Send Me a Message</h3>

                {submitted ? (
                    <>
                        <p>
                            Thank you, {name || "there"}!
                            Your message has been submitted successfully.
                        </p>

                        <button
                            type="button"
                            onClick={handleAnotherMessage}
                        >
                            Send Another Message
                        </button>
                    </>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="Your Name"
                            required
                        />

                        <textarea
                            value={message}
                            onChange={(event) => setMessage(event.target.value)}
                            placeholder="Your Message"
                            rows="5"
                            required
                        />

                        <button type="submit">
                            Send Message
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
}

export default Contact;
