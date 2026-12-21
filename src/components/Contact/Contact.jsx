import { useState } from 'react';
import emailjs from '@emailjs/browser';
import PlayerSprite from '../PlayerSprite/PlayerSprite';
import { useAudio } from '../../context/AudioContext';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(''); // 'success' | 'error' | ''
    const [showVictoryScreen, setShowVictoryScreen] = useState(false);
    const { playSfx } = useAudio();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setSubmitStatus('');

        // Check if all fields are filled
        if (formData.name.trim() && formData.email.trim() && formData.message.trim()) {
            try {
                // Initialize EmailJS with your public key
                // Get your public key from: https://dashboard.emailjs.com/admin/account
                emailjs.init("ISIBtK7dnMFb9_z2a"); // REPLACE THIS

                // Send email using EmailJS
                const response = await emailjs.send(
                    'service_50jq8c8',
                    'template_h5q0se7',
                    {
                        name: formData.name,
                        email: formData.email,
                        message: formData.message,
                        to_email: 'devanshu.shekhar2@gmail.com' // This should be YOUR email
                    }
                );

                if (response.status === 200) {
                    setSubmitStatus('success');
                    setShowVictoryScreen(true);
                    playSfx('victory');
                    // Reset form
                    setFormData({
                        name: '',
                        email: '',
                        message: ''
                    });
                } else {
                    setSubmitStatus('error');
                }
            } catch (error) {
                console.error('Email send error:', error);
                setSubmitStatus('error');
            } finally {
                setIsLoading(false);
            }
        } else {
            setSubmitStatus('error');
            setIsLoading(false);
        }
    };

    const isFormValid = formData.name.trim() && formData.email.trim() && formData.message.trim();

    return (
        <section className="section contact">
            <p className="section-subtitle">Say Hello</p>
            <h2 className="section-title">Send a Postcard</h2>

            <form className="postcard rpg-window" onSubmit={handleSubmit}>
                <div className="postcard-message">
                    <label htmlFor="contact-message">Your message</label>
                    <textarea id="contact-message" name="message" rows="7" placeholder="Hi Devanshu, ..." value={formData.message} onChange={handleChange} required />
                </div>
                <div className="postcard-address">
                    <div className="postcard-stamp" aria-hidden="true">
                        <PlayerSprite face />
                    </div>
                    <label htmlFor="contact-name">Your name</label>
                    <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
                    <label htmlFor="contact-email">Your email</label>
                    <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" value={formData.email} onChange={handleChange} required />
                    <button type="submit" className="btn" disabled={!isFormValid || isLoading}>
                        {isLoading ? 'Sending...' : 'Send postcard'}
                    </button>
                    <p role="status">
                        {submitStatus === 'error' && "That didn't send. Please try again."}
                    </p>
                </div>
            </form>

            {showVictoryScreen && (
                <div className="victory">
                    <h3>Postcard sent!</h3>
                    <p>Thank you. I'll reply to your email soon.</p>
                    <button type="button" className="btn" onClick={() => setShowVictoryScreen(false)}>Write another</button>
                </div>
            )}
        </section>
    );
};

export default Contact;
