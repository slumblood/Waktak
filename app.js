// app.js
class WalkieTalkie {
    constructor() {
        this.socket = io();
        this.localStream = null;
        this.peerConnection = null;
        this.isTalking = false;
        
        this.initializeApp();
    }
    
    async initializeApp() {
        await this.getMicrophoneAccess();
        this.setupEventListeners();
        this.setupWebRTC();
    }
    
    async getMicrophoneAccess() {
        try {
            this.localStream = await navigator.mediaDevices.getUserMedia({ 
                audio: true, 
                video: false 
            });
        } catch (error) {
            console.error('Error accessing microphone:', error);
        }
    }
    
    setupEventListeners() {
        const talkButton = document.getElementById('talkButton');
        
        talkButton.addEventListener('mousedown', () => this.startTalking());
        talkButton.addEventListener('mouseup', () => this.stopTalking());
        talkButton.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.startTalking();
        });
        talkButton.addEventListener('touchend', () => this.stopTalking());
    }
    
    startTalking() {
        if (this.localStream) {
            // Unmute audio track
            this.localStream.getAudioTracks().forEach(track => {
                track.enabled = true;
            });
            this.isTalking = true;
        }
    }
    
    stopTalking() {
        if (this.localStream) {
            // Mute audio track
            this.localStream.getAudioTracks().forEach(track => {
                track.enabled = false;
            });
            this.isTalking = false;
        }
    }
    
    setupWebRTC() {
        // WebRTC peer connection setup would go here
        // This is a simplified version
    }
}

// Start the application
new WalkieTalkie();