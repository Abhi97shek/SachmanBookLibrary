import { Settings, LogOut, Upload, FileUp, Loader2, ArrowLeft } from 'lucide-react';
import React, { useState } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';

export function AdminDashboard() {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const login = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      setAccessToken(tokenResponse.access_token);
    },
    onError: (error) => {
      console.error('Login Failed', error);
      setUploadStatus({ type: 'error', message: 'Failed to authenticate with Google.' });
    },
    scope: 'https://www.googleapis.com/auth/drive.file',
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
      setUploadStatus({ type: null, message: '' });
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken) {
      setUploadStatus({ type: 'error', message: 'Please connect your Google account first.' });
      return;
    }
    if (!selectedFile) {
      setUploadStatus({ type: 'error', message: 'Please select a file to upload.' });
      return;
    }

    setIsUploading(true);
    setUploadStatus({ type: null, message: '' });

    const metadata = {
      name: selectedFile.name,
      mimeType: selectedFile.type || 'application/pdf',
    };

    const form = new FormData();
    form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
    form.append('file', selectedFile);

    try {
      const response = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: form,
      });

      if (!response.ok) {
        throw new Error('Failed to upload file');
      }

      setUploadStatus({ type: 'success', message: `Successfully uploaded ${selectedFile.name} to Google Drive!` });
      setSelectedFile(null);
      
      // Reset file input via form reset
      const formElement = document.getElementById('upload-form') as HTMLFormElement;
      if (formElement) formElement.reset();
      
    } catch (error) {
      console.error('Upload Error:', error);
      setUploadStatus({ type: 'error', message: 'Failed to upload file to Google Drive. Check console for details.' });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-sans selection:bg-[#1A1A1A] selection:text-white pb-24">
      {/* Background patterns */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-warm-glow" />
      <div className="fixed inset-0 z-0 pointer-events-none bg-dot-pattern" />

      {/* Admin Nav */}
      <nav className="relative z-40 bg-white/80 backdrop-blur-md pt-6 pb-4 px-6 md:px-12 flex items-center justify-between border-b border-neutral-200/60 shadow-sm">
        <div className="flex items-center gap-3">
          <Link to="/" className="w-10 h-10 bg-[#EBE7DF] hover:bg-[#DCD8D0] rounded-xl flex items-center justify-center shadow-sm transition-colors mr-2">
            <ArrowLeft className="w-5 h-5 text-[#1A1A1A]" />
          </Link>
          <div className="w-10 h-10 bg-[#B69B74] rounded-xl flex items-center justify-center shadow-md">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg leading-none tracking-tight text-[#1A1A1A]">Admin Dashboard</span>
            <span className="text-[9px] font-sans uppercase tracking-[0.15em] text-neutral-500 font-semibold mt-1.5 leading-none">Sachman Institute</span>
          </div>
        </div>

        {accessToken ? (
          <button 
            onClick={() => setAccessToken(null)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-neutral-600 hover:text-red-600 transition-colors"
          >
            <LogOut className="w-4 h-4" /> Disconnect Drive
          </button>
        ) : (
          <button 
            onClick={() => login()}
            className="flex items-center gap-2 bg-[#4285F4] hover:bg-[#3367D6] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-sm"
          >
            Connect Google Drive
          </button>
        )}
      </nav>

      <main className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 pt-16">
        <header className="mb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight mb-4 text-[#1A1A1A]">
            Library Management
          </h1>
          <p className="font-sans text-neutral-600 max-w-xl">
            Upload new PDF books to your authenticated Google Drive. Books uploaded here will be securely stored in your personal Google account.
          </p>
        </header>

        <div className="bg-white rounded-[24px] p-8 md:p-12 shadow-sm border border-neutral-200/60">
          {!accessToken ? (
             <div className="text-center py-12">
               <div className="w-16 h-16 bg-[#EBE7DF] rounded-full flex items-center justify-center mx-auto mb-6">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg" alt="Google Drive" className="w-8 h-8 opacity-80 mix-blend-multiply" />
               </div>
               <h3 className="font-serif text-2xl font-medium text-[#1A1A1A] mb-3">Connect to Google Drive</h3>
               <p className="font-sans text-neutral-500 mb-8 max-w-md mx-auto">
                 To upload books directly, please connect your Google Drive account. We only request permission to manage files created by this app.
               </p>
               <button 
                onClick={() => login()}
                className="bg-[#1A1A1A] hover:bg-black text-white px-8 py-3.5 rounded-full text-sm font-semibold transition-all shadow-md inline-flex items-center gap-3"
               >
                 Connect Account
               </button>
             </div>
          ) : (
            <form id="upload-form" onSubmit={handleUpload} className="flex flex-col gap-8">
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#1A1A1A] mb-2 flex items-center gap-3">
                  <Upload className="w-6 h-6 text-[#B69B74]" /> Upload Book to Drive
                </h3>
                <p className="font-sans text-sm text-neutral-500">Select a PDF or EPUB document to add to your library storage.</p>
              </div>

              {uploadStatus.message && (
                <div className={`p-4 rounded-xl text-sm font-medium ${uploadStatus.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                  {uploadStatus.message}
                </div>
              )}
              
              <div 
                className="border-2 border-dashed border-neutral-300 rounded-[20px] p-10 text-center hover:border-neutral-400 transition-colors bg-[#FAF9F6]/50 cursor-pointer relative"
              >
                <input 
                  type="file" 
                  accept=".pdf,.epub"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={isUploading}
                />
                
                {selectedFile ? (
                  <div className="flex flex-col items-center gap-3 text-[#1A1A1A]">
                    <FileUp className="w-12 h-12 text-[#1C4669]" />
                    <div>
                      <div className="font-medium">{selectedFile.name}</div>
                      <div className="text-xs text-neutral-500 mt-1">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3 text-neutral-500">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-2">
                       <Upload className="w-6 h-6" />
                    </div>
                    <div className="font-medium text-[#1A1A1A]">Click to select a book file</div>
                    <div className="text-xs">PDF or EPUB (Max 50MB)</div>
                  </div>
                )}
              </div>

              <div className="flex justify-end pt-4 border-t border-neutral-100">
                <button 
                  type="submit" 
                  disabled={!selectedFile || isUploading}
                  className="bg-[#1A1A1A] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-black text-white px-10 py-3.5 rounded-full text-sm font-semibold transition-all inline-flex items-center gap-2 min-w-[180px] justify-center"
                >
                  {isUploading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Uploading...</>
                  ) : (
                    'Upload Book'
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
