import { cookieStorage, createStorage } from "wagmi";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import { mainnet, arbitrum } from "@reown/appkit/networks"
import { SolanaAdapter } from "@reown/appkit-adapter-solana"
import { solana, solanaDevnet } from "@reown/appkit/networks"
export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID

if (!projectId) {
    throw new Error("Project Id is not defined")
}

export const networks = [mainnet, arbitrum, solana, solanaDevnet]

export const wagmiAdapter = new WagmiAdapter({
    storage: createStorage({
        storage: cookieStorage
    }),
    ssr:true,
    networks,
    projectId
}) 

export const solanaAdapter = new SolanaAdapter();


export const config = [wagmiAdapter, solanaAdapter]