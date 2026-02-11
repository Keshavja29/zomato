import React, { useEffect, useRef, useState } from 'react';
import { Screen } from '../types';

export const CameraScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [permissionDenied, setPermissionDenied] = useState(false);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      // If displaying uploaded video, don't start camera
      if (videoSrc) return;

      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            // Request both video and audio
            stream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: 'user' }, 
                audio: true 
            });
            
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                setPermissionDenied(false);
            }
        }
      } catch (err) {
        console.log("Camera access denied or not available", err);
        setPermissionDenied(true);
      }
    };

    if (videoSrc) {
        // Handle uploaded video playback
        if (videoRef.current) {
            // Stop any existing stream on the element
            if (videoRef.current.srcObject) {
                 const currentStream = videoRef.current.srcObject as MediaStream;
                 currentStream.getTracks().forEach(track => track.stop());
                 videoRef.current.srcObject = null;
            }
            videoRef.current.src = videoSrc;
            videoRef.current.load();
            videoRef.current.play().catch(e => console.log("Play error", e));
        }
    } else {
        startCamera();
    }

    return () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
        // If we switch away, stop stream if it exists
        if (videoRef.current && videoRef.current.srcObject) {
            const currentStream = videoRef.current.srcObject as MediaStream;
            currentStream.getTracks().forEach(track => track.stop());
        }
    }
  }, [videoSrc]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoSrc(url);
      setPermissionDenied(false); // Clear error if uploading
    }
  };

  return (
    <div className="h-full w-full bg-black relative flex flex-col">
        {/* Hidden File Input */}
        <input 
            type="file" 
            ref={fileInputRef} 
            accept="video/*" 
            className="hidden" 
            onChange={handleFileChange}
        />

        {/* Viewfinder */}
        <div className="flex-1 relative rounded-b-3xl overflow-hidden bg-[#1a1a1a]">
            <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted={!videoSrc} // Mute camera stream to avoid feedback, unmute upload
                loop 
                className={`h-full w-full object-cover ${permissionDenied ? 'hidden' : ''}`} 
            />
            
            {/* Permission Denied / Fallback State */}
            {permissionDenied && !videoSrc && (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-[#1a1a1a] text-white p-8 text-center">
                    <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
                        <span className="material-icons-round text-4xl text-red-500">videocam_off</span>
                    </div>
                    <h3 className="text-xl font-bold mb-3">Camera Access Needed</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-8">
                        To record food reels, please enable camera and microphone access in your browser settings.
                    </p>
                    <button 
                        onClick={() => window.location.reload()}
                        className="px-8 py-3 bg-white text-black rounded-full font-bold text-sm hover:bg-gray-200 transition-colors"
                    >
                        Enable Access
                    </button>
                    <button 
                         onClick={handleUploadClick}
                         className="mt-4 text-primary text-sm font-semibold"
                    >
                        Upload from Gallery instead
                    </button>
                </div>
            )}

            {/* Overlays (Only show if permitted or uploading) */}
            {(!permissionDenied || videoSrc) && (
                <>
                    <div className="absolute top-0 w-full p-4 pt-12 flex justify-between items-center text-white z-10">
                        <button onClick={onBack}><span className="material-icons-round text-2xl shadow-sm">close</span></button>
                        <div className="bg-black/30 backdrop-blur px-3 py-1 rounded-full text-xs font-bold">15s</div>
                        <button><span className="material-icons-round text-2xl shadow-sm">flip_camera_ios</span></button>
                    </div>

                    <div className="absolute right-4 top-24 flex flex-col gap-6 items-center z-10">
                         {['speed', 'auto_fix_high', 'timer', 'music_note'].map((icon, i) => (
                             <button key={i} className="flex flex-col items-center gap-1 group">
                                 <div className="w-8 h-8 rounded-full bg-black/20 backdrop-blur flex items-center justify-center">
                                     <span className="material-icons-round text-white text-lg">{icon}</span>
                                 </div>
                             </button>
                         ))}
                    </div>
                </>
            )}
        </div>

        {/* Controls */}
        <div className="h-32 bg-black flex items-center justify-around px-8 pb-4">
             <button onClick={handleUploadClick} className="flex flex-col items-center gap-1 opacity-70 hover:opacity-100">
                 <div className="w-10 h-10 rounded-lg border-2 border-white/20 overflow-hidden">
                     <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=100&auto=format&fit=crop" className="w-full h-full object-cover"/>
                 </div>
                 <span className="text-[10px] text-white">Upload</span>
             </button>

             <button 
                className={`w-20 h-20 rounded-full border-4 border-white flex items-center justify-center relative group ${permissionDenied && !videoSrc ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={permissionDenied && !videoSrc}
             >
                 <div className="w-16 h-16 rounded-full bg-red-500 group-active:scale-90 transition-transform duration-200"></div>
             </button>

             <button className="flex flex-col items-center gap-1 opacity-70 hover:opacity-100">
                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                     <span className="material-icons-round text-white">face</span>
                 </div>
                 <span className="text-[10px] text-white">Effects</span>
             </button>
        </div>
    </div>
  );
};