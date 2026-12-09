# Notes

## Learner preferences
- Developer, new to blockchain. Skip general programming basics.
- ~1 hr sessions, a few times a week: lessons can be longer and include real terminal work.
- Environment: WSL2 Linux. Open lessons with `explorer.exe "$(wslpath -w <file>)"`.

## Working notes
- Tentative arc (revise with learning records):
  1. Accounts, transactions, gas: anvil + cast (lesson 0001)
  2. First contract: Solidity basics, storage vs memory, deploy to anvil with forge
  3. Testing with forge (unit + fuzz); reverts, custom errors, events
  4. Contract calls from TS with viem; ABI encoding
  5. wagmi frontend: connect a wallet, read/write
  6. Tokens: ERC-20/721 via OpenZeppelin; approvals
  7. Security basics for builders: reentrancy, access control, CEI pattern
  8. Testnet deploy + verification; then Speedrun Ethereum challenges as portfolio
- No GLOSSARY.md yet: add terms only once the learner can use them (start after lesson 0001 feedback).
