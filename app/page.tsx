'use client';

import  { useAccount } from "wagmi";

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 flex flex-col sm:flex-row items-center gap-6">
        {/* Wallet Connect */}
        <div className="flex flex-col items-center">
          <h2 className="font-semibold text-lg mb-2">Wallet</h2>
          <w3m-button />
        </div>

        {/* Network Switch */}
        <div className="flex flex-col items-center">
          <h2 className="font-semibold text-lg mb-2">Network</h2>
          <w3m-network-button />
        </div>
      </div>

      {isConnected && (
        <p className="mt-6 text-green-600 font-medium">
          You are connected! 🎉
        </p>
      )}
    </div>
  )
}

