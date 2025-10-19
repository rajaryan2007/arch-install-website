import React from 'react';
  





const ArchInstallGuide = () => {
  return (
  <div>
      <h1 className="text-3xl font-bold mb-4 border-b border-gray-700 pb-2">
        Dual Boot Arch setup and Window 
      </h1>
      
      <div className="space-y-6">
       
        <div>
          <h2 className="text-2xl font-semibold mb-3">Step 1: Download the Arch Linux ISO</h2>
          <p className="text-gray-300 mb-3">
            First, you need to download the latest ISO image directly from the official Arch Linux website. This file contains the installation environment.
          </p>
          <a 
            href="https://archlinux.org/download/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
          >
            Download Arch Linux ISO
          </a>
        </div>

        
        <div>
          <h2 className="text-2xl font-semibold mb-3">Step 2: Create a Bootable USB Drive</h2>
          <p className="text-gray-300 mb-3">
            To boot the Arch Linux installer on your machine, you must write the ISO file to a USB drive. Rufus is a reliable tool for this purpose on Windows.
          </p>
          <p className="text-gray-400 mb-4">
            Follow these steps in Rufus:
          </p>
          <ol className="list-decimal list-inside space-y-2 bg-gray-800 p-4 rounded-md">
            <li>Select your USB device from the 'Device' dropdown.</li>
            <li>Click 'SELECT' and choose the Arch Linux ISO file you downloaded.</li>
            <li>Ensure the Partition scheme is set to 'GPT' for modern UEFI systems.</li>
            <li>Leave other settings at their default values and click 'START'.</li>
          </ol>
          <a 
            href="https://rufus.ie/en/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-block mt-4 bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
          >
            Get Rufus
          </a>
        </div>
      </div>
    </div>
  );
};

export default ArchInstallGuide;

