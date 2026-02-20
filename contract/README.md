# Quiz3 Move Contract

## Deploy

1. Install Aptos CLI: https://aptos.dev/tools/aptos-cli
2. Initialize: `aptos init --network testnet`
3. Fund account: https://aptos.dev/en/network/faucet
4. Compile: `aptos move compile --named-addresses quiz3=<YOUR_ADDRESS>`
5. Deploy: `aptos move publish --named-addresses quiz3=<YOUR_ADDRESS> --assume-yes`
6. Set `EXPO_PUBLIC_QUIZ_MODULE_ADDRESS` to your deployed module address (e.g. `0x123...::quiz3`)
