'use client'
import { wagmiAdapter, projectId, networks, solanaAdapter } from "@/config"
import { createAppKit } from "@reown/appkit"
import { mainnet, arbitrum, solana, solanaDevnet } from '@reown/appkit/networks'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React, { Children, type ReactNode } from 'react'
import { cookieToInitialState, WagmiProvider, type Config } from "wagmi"

const queryClient = new QueryClient()

if (!projectId) {
    throw new Error("Project Id is not defined")
}

const metadata = {
    name: "appkit-example",
    description: "Appkit Example -EVM",
    url: "https://exampleapp.com",
    icons: ["https://avatars.githubusercontent.com/u/37784886"]

}

const modal = createAppKit({
    adapters: [wagmiAdapter, solanaAdapter],
    projectId,
    networks: [solana, mainnet, arbitrum, solanaDevnet],
    defaultNetwork: solana,
    features: {
        analytics: true,
        email: false,
        socials: false,
        emailShowWallets: false
        },
        themeMode: 'light'
})

function ContextProvider({ children, cookies }: { children:ReactNode; cookies: string | null }) {
    const initialState = cookieToInitialState(wagmiAdapter.wagmiConfig as Config, cookies)

    return (
        <WagmiProvider config={wagmiAdapter.wagmiConfig as Config} initialState={initialState}>
            <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
        </WagmiProvider>
    )
}

export default ContextProvider