# Ethereum Smart Contract & dApp Development Resources

## Knowledge

### Protocol fundamentals
- [Docs: ethereum.org developer docs](https://ethereum.org/developers/docs/)
  The official, community-maintained Ethereum docs. Use for: accounts, transactions, gas, the EVM, blocks, and any protocol-level claim. First source to cite.
  - [Accounts](https://ethereum.org/developers/docs/accounts/), [Transactions](https://ethereum.org/developers/docs/transactions/), [Gas and fees](https://ethereum.org/developers/docs/gas/)
- [Book: _Mastering Ethereum_ by Antonopoulos & Wood (free on GitHub)](https://github.com/ethereumbook/ethereumbook)
  The classic deep reference. The free repo is the 1st edition, so some parts (e.g. pre-Merge consensus, pre-EIP-1559 fees) are dated; a 2nd edition exists. Use for: depth on keys, wallets and the EVM; check gas and consensus details against ethereum.org.

### Solidity & contracts
- [Docs: Solidity language docs](https://docs.soliditylang.org/)
  The primary reference for the language. Its "Solidity by Example" section (voting, auction, etc.) is a good first read after the basics. Use for: syntax, semantics, compiler versions. Deploy with the latest released version.
- [Course: Cyfrin Updraft (free)](https://updraft.cyfrin.io/courses)
  Patrick Collins' video curriculum: Blockchain Basics → Solidity → Foundry Fundamentals → Advanced Foundry. 200k+ students; Sherlock rates it a top free pick. Use for: video walkthroughs that pair with lessons; the main long-form course spine.
- [Docs: Foundry](https://getfoundry.sh/)
  Official docs for forge (build/test/deploy), cast (chain interaction), anvil (local node) and chisel. Use for: exact CLI syntax. Install: `curl -L https://foundry.paradigm.xyz | bash` then `foundryup`.

### dApps / frontend
- [Docs: viem](https://viem.sh/docs/getting-started)
  Low-level TypeScript interface for Ethereum (Clients, Transports, Chains). Use for: reading/writing chain data from TS.
- [Docs: wagmi](https://wagmi.sh/react)
  React hooks built on viem + TanStack Query. Use for: wallet connection, contract reads and writes in React.
- [Tutorial: ethereum.org, "Building a user interface for your contract"](https://ethereum.org/developers/tutorials/creating-a-wagmi-ui-for-your-contract)
  TypeScript + React + Vite + wagmi end to end. Use for: the first frontend lesson.

### Portfolio-building practice
- [Speedrun Ethereum (BuidlGuidl)](https://speedrunethereum.com/start)
  Free, progressive challenges (NFT → staking → token vendor → dice game → DEX …) built on Scaffold-ETH 2, with a public portfolio. Use for: hands-on projects that double as portfolio pieces.

### Career
- [Article: Sherlock, "How to Learn Solidity: fastest path from zero to job-ready"](https://sherlock.xyz/post/how-to-learn-solidity-the-fastest-path-from-zero-to-job-ready-in-2026)
  Secondary source (an audit firm's blog). Use for: sanity-checking curriculum order; not for technical claims.

## Wisdom (Communities)

- [BuidlGuidl](https://buidlguidl.com/) and its Telegram channels
  The community around Speedrun Ethereum and Scaffold-ETH. Use for: help on challenges, finding builders, a pipeline into building and grants.
- [Ethereum Stack Exchange](https://ethereum.stackexchange.com/)
  Q&A with voting. Use for: specific, well-formed technical questions (search first; old answers may predate Solidity 0.8 / EIP-1559).
- [ETHGlobal events](https://ethglobal.com/events)
  The main hackathon series (2026: Cannes, New York, Lisbon, Tokyo, Mumbai; check the site for 2027). Use for: shipping under pressure, prizes, meeting teams and clients.
- Freelance channels: [Gitcoin](https://www.gitcoin.co/) (grants/bounties), [Web3.career](https://web3.career/), Upwork. Use for: first paid work once the portfolio exists.

## Gaps
- Current state of Gitcoin bounties (volume, process) in 2026–27: unverified.
- A trusted, current smart-contract *security* primer for builders (not auditors). Candidates to evaluate: Updraft security course, Solidity docs "Security Considerations".
- Scaffold-ETH 2's current default contract tooling (Hardhat vs Foundry): verify before the Speedrun lesson.
