import React, { useState } from 'react';

import CommandBlock from './components';



const WifiConnectGuide = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 border-b border-gray-700 pb-2">
        Connect to Wi-Fi
      </h1>
      <p className="text-gray-300 mb-4">
        Before installing Arch, you need an internet connection. The Arch ISO includes the <code className="bg-gray-700 px-1 rounded">iwd</code> tool. Use these commands in sequence to connect to your Wi-Fi network.
      </p>

      <div className="space-y-6">
        <h2 className="text-2xl font-semibold mb-3">Connecting with `iwctl`</h2>
        
        <CommandBlock
          command="iwctl"
          description="Enter the interactive prompt for iwd."
        />

        <p className="text-gray-400">Once inside the `iwctl` prompt, follow these steps:</p>
        
        <CommandBlock
          command="device list"
          description="List your wireless devices to find the device name (e.g., wlan0)."
        />
        
        <CommandBlock
          command="station wlan0 scan"
          description="Scan for networks. (Replace 'wlan0' with your device name)."
        />

        <CommandBlock
          command="station wlan0 get-networks"
          description="List the available Wi-Fi networks."
        />
        
        <CommandBlock
          command="station wlan0 connect YOUR_WIFI_NAME"
          description="Connect to your network. (Replace 'YOUR_WIFI_NAME' with your network's name). You will be prompted for your password."
        />

        <CommandBlock
          command="exit"
          description="Once connected, exit the iwctl prompt."
        />

        <div>
          <h3 className="text-xl font-semibold mb-2">Verify Connection</h3>
          <p className="text-gray-400 mb-2">
            After exiting `iwctl`, you can test your connection by pinging a website.
          </p>
          <CommandBlock
            command="ping archlinux.org"
            description="If you see replies, you are connected. Press Ctrl+C to stop."
          />
        </div>
      </div>
    </div>
  );
};

export default WifiConnectGuide;
