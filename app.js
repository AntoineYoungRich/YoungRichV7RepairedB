
const contractAddress = "0xb814fF90AcAB8bFA34B7292f27C2f776DA1D17fC";
const abi = [
  {
    "inputs": [{"internalType": "address","name": "user","type": "address"}],
    "name": "getBalance",
    "outputs": [{"internalType": "uint256","name": "","type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "address","name": "user","type": "address"}],
    "name": "getReserve",
    "outputs": [{"internalType": "uint256","name": "","type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "withdraw",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "receiveFunds",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  }
];

let provider;
let signer;
let contract;
let userAddress;

async function connectWallet() {
    try {
        provider = new ethers.providers.Web3Provider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        signer = provider.getSigner();
        userAddress = await signer.getAddress();
        contract = new ethers.Contract(contractAddress, abi, signer);
        document.getElementById("status").innerText = "Wallet connected: " + userAddress;
        updateValues();
    } catch (err) {
        console.error("Connection error:", err);
        document.getElementById("status").innerText = "Connection failed.";
    }
}

async function updateValues() {
    try {
        const balance = await contract.getBalance(userAddress);
        const reserve = await contract.getReserve(userAddress);
        document.getElementById("balance").innerText = ethers.utils.formatEther(balance);
        document.getElementById("reserve").innerText = ethers.utils.formatEther(reserve);
    } catch (err) {
        console.error("Error updating values:", err);
        document.getElementById("status").innerText = "Error updating balance/reserve.";
    }
}

async function getBalance() {
    updateValues();
}

async function getReserve() {
    updateValues();
}

async function withdraw() {
    try {
        const tx = await contract.withdraw();
        await tx.wait();
        document.getElementById("status").innerText = "Withdrawal successful!";
        updateValues();
    } catch (err) {
        console.error("Withdraw error:", err);
        document.getElementById("status").innerText = "Withdraw failed.";
    }
}

async function deposit() {
    try {
        const tx = await signer.sendTransaction({
            to: contractAddress,
            value: ethers.utils.parseEther("0.05")
        });
        await tx.wait();
        document.getElementById("status").innerText = "Deposit successful!";
        updateValues();
    } catch (err) {
        console.error("Deposit error:", err);
        document.getElementById("status").innerText = "Deposit failed.";
    }
}
