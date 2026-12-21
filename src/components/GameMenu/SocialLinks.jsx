import { Github, Linkedin, Code2, Mail, Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../../context/AudioContext';
import './SocialLinks.css';

const SocialLinks = () => {
    const { isMuted, toggleMute } = useAudio();

    return (
        <div className="social-links">
            <a href="https://github.com/Devanshu269" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Github size={22} /></a>
            <a href="https://linkedin.com/in/devanshu-shekhar-968115b0" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={22} /></a>
            <a href="https://leetcode.com/u/N1k0zY/" target="_blank" rel="noreferrer" aria-label="LeetCode" title="LeetCode"><Code2 size={22} /></a>
            <a href="mailto:devanshu.shekhar2@gmail.com" aria-label="Email" title="Email"><Mail size={22} /></a>
            <button type="button" onClick={toggleMute} aria-label="Sound" aria-pressed={!isMuted} title="Sound">
                {isMuted ? <VolumeX size={22} /> : <Volume2 size={22} />}
            </button>
        </div>
    );
};

export default SocialLinks;
